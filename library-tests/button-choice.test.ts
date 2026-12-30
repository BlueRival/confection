// A button group that keeps a choice, in each engine: by pointer and keyboard, what a screen reader gets, what a form sends, and the theme it sets.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const [GROUP, BUTTON] = [`${readPrefix()}-button-group`, `${readPrefix()}-button`];
const buttons = (...names: readonly string[]): string => names.map((name) => `<${BUTTON} value="${name.toLowerCase()}">${name}</${BUTTON}>`).join('');
const BODY = `<form>
  <${GROUP} id="one" label="Period" name="period" selection="single" value="week">${buttons('Day', 'Week', 'Month')}</${GROUP}>
  <${GROUP} id="many" label="Show" name="show" selection="multiple">${buttons('Open', 'Closed')}</${GROUP}>
</form>
<${GROUP} id="theme" label="Theme" selection="single">${buttons('Light', 'Dark', 'System')}</${GROUP}>
<div style="width: 180px"><${GROUP} id="narrow" label="Period" selection="single">${buttons('This quarter', 'This half year')}</${GROUP}></div>`;

// The script of a page that lets a button group choose the theme, as the example "Theme choice" gives it.
const THEME_SCRIPT = `import { readTheme, setTheme } from './html/index.js';
const group = document.querySelector('#theme');
group.value = readTheme();
group.addEventListener('change', () => setTheme(group.value));
window.keptTheme = readTheme;`;

// What the page shows as its theme, what the browser keeps, and what the library reads as the choice.
const themeOf = (page: Page): Promise<string> =>
  page.evaluate(() =>
    [document.documentElement.dataset['theme'] ?? 'none', localStorage.getItem('cf-theme') ?? 'none', Reflect.get(window, 'keptTheme')()].join(' '),
  );

const sent = (page: Page): Promise<string> =>
  page.evaluate(() => {
    const form = document.querySelector('form') ?? undefined;
    return [...new FormData(form)].map(([name, value]) => `${name}=${typeof value === 'string' ? value : 'file'}`).join('&');
  });

describe.each(ENGINE_NAMES)('a button group with a choice in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [GROUP, BUTTON]);
  });
  afterAll(() => browser.close());

  it('is a group of radio buttons with one Tab stop: the arrow keys choose, and the form sends the choice', async () => {
    const radio = (name: string) => page.locator('#one').getByRole('radio', { name });
    expect(await page.locator('#one').getByRole('radiogroup', { name: 'Period' }).count()).toBe(1);
    expect(await page.locator('#one').getByRole('radio').count()).toBe(3);
    await expect.poll(() => radio('Week').isChecked()).toBe(true);
    expect(await sent(page)).toBe('period=week');
    await radio('Day').click();
    await expect.poll(() => sent(page)).toBe('period=day');
    await page.keyboard.press('ArrowLeft');
    await expect.poll(() => radio('Month').isChecked()).toBe(true);
    expect(await sent(page)).toBe('period=month');
    expect(await page.evaluate(() => document.activeElement?.getAttribute('value'))).toBe('month');
    // Safari goes past buttons with the Tab key unless its user changes a setting, so the stops are counted.
    const stops = await page
      .locator('#one')
      .getByRole('radio')
      .evaluateAll((all) => all.map((one) => one.getAttribute('tabindex')));
    expect(stops).toEqual(['-1', '-1', '0']);
  });

  it('turns several buttons on and off, and sends each of them', async () => {
    const button = (name: string) => page.locator('#many').getByRole('button', { name });
    await button('Closed').click();
    await button('Open').click();
    await expect.poll(() => sent(page)).toContain('show=open&show=closed');
    await button('Closed').click();
    await expect.poll(() => button('Closed').getAttribute('aria-pressed')).toBe('false');
    expect(await sent(page)).toMatch(/show=open$/u);
  });

  it('gives the chosen button a border and a surface of its own, and keeps each button in its place when the choice moves', async () => {
    const look = (name: string) =>
      page
        .locator('#one')
        .getByRole('radio', { name })
        .evaluate((one) => {
          const { backgroundColor, boxShadow } = getComputedStyle(one);
          return { backgroundColor, boxShadow, left: Math.round(one.getBoundingClientRect().left) };
        });
    const before = [await look('Day'), await look('Week'), await look('Month')];
    await page.locator('#one').getByRole('radio', { name: 'Week' }).click();
    await expect.poll(async () => (await look('Week')).boxShadow).not.toBe('none');
    expect((await look('Week')).backgroundColor).not.toBe(before[1]?.backgroundColor);
    expect([(await look('Day')).left, (await look('Week')).left, (await look('Month')).left]).toEqual(before.map(({ left }) => left));
  });

  it('chooses the theme of the page with the two functions of the library, and the choice is kept', async () => {
    await page.addScriptTag({ type: 'module', content: THEME_SCRIPT });
    const radio = (name: string) => page.locator('#theme').getByRole('radio', { name });
    await expect.poll(() => radio('System').isChecked()).toBe(true);
    await radio('Dark').click();
    await expect.poll(() => themeOf(page)).toBe('dark dark dark');
    // A new page names no theme: the choice comes from what the browser kept.
    await page.evaluate(() => document.documentElement.removeAttribute('data-theme'));
    expect(await themeOf(page)).toBe('none dark dark');
    await radio('System').click();
    await expect.poll(() => themeOf(page)).toBe('none system system');
  });

  it('stacks its buttons where they do not fit side by side', async () => {
    const boxes = await page.locator(`#narrow ${BUTTON}`).evaluateAll((all) => all.map((one) => one.getBoundingClientRect().toJSON()));
    expect(boxes[1].top).toBeGreaterThanOrEqual(boxes[0].bottom);
    expect(boxes[1].right).toBeLessThanOrEqual(181);
  });
});
