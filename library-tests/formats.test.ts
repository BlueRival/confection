// The formats of dates, times and numbers in each engine: a page, a part of it and one component set them, each element follows, and what a form sends stays.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const [DATE, TIME, NUMBER] = [`${prefix}-date-picker`, `${prefix}-time-picker`, `${prefix}-number-input`];
const BODY = `<form>
  <${DATE} id="date" name="date" label="Start" value="2026-10-05"></${DATE}>
  <${DATE} id="own" name="own" label="End" value="2026-10-05" data-formats="date: D MMM YYYY"></${DATE}>
  <${TIME} id="time" name="time" label="Time" value="14:30"></${TIME}>
  <${NUMBER} id="amount" name="amount" label="Amount" value="1234567.5"></${NUMBER}>
</form>`;

describe.each(ENGINE_NAMES)('the formats of a page in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [DATE, TIME, NUMBER]);
  });
  afterAll(() => browser.close());

  const use = (formats: string): Promise<void> =>
    page.evaluate((text) => {
      document.documentElement.dataset['formats'] = text;
    }, formats);
  const shown = (): Promise<string[]> =>
    Promise.all(['date', 'own', 'time'].map(async (id) => (await page.locator(`#${id} input`).first().inputValue()).replace(/\s/g, ' ')));
  const sent = (): Promise<Record<string, string>> =>
    page.evaluate(() =>
      Object.fromEntries(
        [...new FormData(document.querySelector('form') ?? undefined)].map(([name, value]) => [name, typeof value === 'string' ? value : value.name]),
      ),
    );

  it('change every field at once, and leave the component that has a format of its own', async () => {
    const before = await sent();
    await use('us');
    await expect.poll(shown).toEqual(['10/05/2026', '5 Oct 2026', '2:30 PM']);
    await use('uk');
    await expect.poll(shown).toEqual(['05/10/2026', '5 Oct 2026', '14:30']);
    expect(await sent()).toEqual(before);
    expect(before).toMatchObject({ date: '2026-10-05', own: '2026-10-05', time: '14:30' });
  });

  it('are what a person types, and the form sends the same as ever', async () => {
    await use('europe');
    await page.locator('#date input').first().fill('06/10/2026');
    await page.locator('#own input').first().fill('7 October 2026');
    await page.locator('#amount input').first().fill('1.250,75');
    await page.locator('#amount input').first().blur();
    await expect.poll(sent).toMatchObject({ date: '2026-10-06', own: '2026-10-07', amount: '1250.75' });
  });
});
