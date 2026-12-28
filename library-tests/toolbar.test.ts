// The toolbar in each engine: at every width each control is in the bar or in its menu, and the keyboard reaches all of them.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const P = readPrefix();
const BUTTONS = ['Edit', 'Copy', 'Download', 'Email', 'Print'];
const BODY = `<div id="room" style="width: 1100px"><${P}-toolbar id="bar" label="Orders"><${P}-search-input id="find" label="Search orders" hide-label></${P}-search-input><${P}-button-group label="View" selection="single" value="list"><${P}-button value="list">List</${P}-button><${P}-button value="board">Board</${P}-button></${P}-button-group><hr>${BUTTONS.map((name) => `<${P}-button variant="secondary" id="${name}">${name}</${P}-button>`).join('')}</${P}-toolbar></div><button id="after">After</button>`;

describe.each(ENGINE_NAMES)('a toolbar in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(
      page,
      ['toolbar', 'search-input', 'button-group', 'button', 'dropdown-menu'].map((name) => `${P}-${name}`),
    );
    await page.locator('#bar [role="toolbar"]').waitFor();
    await page.locator('#find input[tabindex="0"]').waitFor();
  });
  afterAll(() => browser.close());

  const setRoom = (width: number, direction = 'ltr'): Promise<void> =>
    page.locator('#room').evaluate((room, style) => room.setAttribute('style', style), `width: ${width}px; direction: ${direction}`);
  // How many controls stand in the bar, how many are in the menu, and by how many pixels one of them stands out of the bar.
  const state = (): Promise<{ shown: number; moved: number; out: number }> =>
    page.locator('#bar').evaluate((bar) => {
      const room = bar.getBoundingClientRect();
      const more = bar.shadowRoot?.querySelector('[part="more"]');
      const isMenuOn = more !== null && more !== undefined && getComputedStyle(more).visibility === 'visible';
      const units = [...bar.children].filter((one) => one.localName !== 'hr' && one.getClientRects().length > 0);
      const boxes = [...units, ...(isMenuOn ? [more] : [])].map((one) => one.getBoundingClientRect());
      return {
        shown: units.length,
        moved: (Reflect.get(more ?? {}, 'items') as object[]).length,
        out: Math.max(...boxes.map((box) => Math.round(Math.max(room.left - box.left, box.right - room.right)))),
      };
    });

  it.each(['ltr', 'rtl'])('shows or moves each control, and cuts none off, at any width (%s)', async (direction) => {
    for (const width of [1100, 800, 620, 480, 320, 200]) {
      await setRoom(width, direction);
      // The two buttons of the group are two items of the menu, and one thing in the bar.
      await expect
        .poll(async () => {
          const { shown, moved, out } = await state();
          return [shown + moved === 7 || shown + moved === 8, out <= 0];
        })
        .toEqual([true, true]);
    }
    await expect.poll(async () => (await state()).shown).toBe(1);
    await setRoom(1100);
    await expect.poll(state).toMatchObject({ shown: 7, moved: 0 });
  });

  it('runs a button from the menu with the keyboard', async () => {
    await setRoom(480);
    await expect.poll(async () => (await state()).moved).toBeGreaterThan(0);
    await page.evaluate(() => {
      document.querySelector('#Print')?.addEventListener('click', () => document.body.setAttribute('data-ran', 'Print'));
    });
    await page.locator('#find input').focus();
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowDown');
    await expect.poll(() => page.locator('#bar [role="menu"]').isVisible()).toBe(true);
    await page.keyboard.press('End');
    await page.keyboard.press('Enter');
    await expect.poll(() => page.evaluate(() => document.body.getAttribute('data-ran'))).toBe('Print');
    await setRoom(1100);
    await expect.poll(async () => (await state()).moved).toBe(0);
  });

  it('keeps the arrow keys in a text until its end, and is one Tab stop', async () => {
    const at = (): Promise<string> => page.evaluate(() => document.activeElement?.id || (document.activeElement?.textContent ?? ''));
    await page.locator('#find input').fill('ab');
    await page.keyboard.press('ArrowLeft');
    expect(await at()).toBe('find');
    await page.keyboard.press('ArrowRight');
    expect(await at()).toBe('find');
    await page.keyboard.press('ArrowRight');
    expect(await at()).toBe('List');
    await page.keyboard.press('End');
    expect(await at()).toBe('Print');
    await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab');
    expect(await at()).toBe('after');
  });
});
