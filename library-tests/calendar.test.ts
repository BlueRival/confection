// The choice of a month and a year in each engine, in a calendar and in the popup of a date picker.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const [CALENDAR, PICKER] = [`${readPrefix()}-calendar`, `${readPrefix()}-date-picker`];
const BODY = `<${CALENDAR} id="calendar" today="2026-10-14" view="2026-10"></${CALENDAR}>
  <${PICKER} id="picker" label="Birth date" value="2026-10-20"></${PICKER}>`;

describe.each(ENGINE_NAMES)('the choice of a month and a year in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [CALENDAR, PICKER]);
  });
  afterAll(() => browser.close());

  it('takes the place of the days, with the year on view in the middle of its list', async () => {
    const calendar = page.locator('#calendar');
    const before = await calendar.boundingBox();
    await calendar.locator('[part="title-button"]').click();
    const [list, year, after] = await Promise.all([
      calendar.getByRole('listbox', { name: 'Years' }).boundingBox(),
      calendar.getByRole('option', { name: '2026', exact: true }).boundingBox(),
      calendar.boundingBox(),
    ]);
    const middle = (box: typeof list): number => (box?.y ?? 0) + (box?.height ?? 0) / 2;
    expect(Math.abs(middle(list) - middle(year))).toBeLessThan(3);
    expect(after?.width).toBe(before?.width);
    expect(Math.abs((after?.height ?? 0) - (before?.height ?? 0))).toBeLessThan(3);
    await page.keyboard.press('Escape');
  });

  it('finds a date 30 years back in a date picker with four clicks', async () => {
    const picker = page.locator('#picker');
    await picker.locator('[part="button"]').click();
    await picker.locator('[part="title-button"]').click();
    await picker.getByRole('option', { name: '1996', exact: true }).click();
    await picker.getByRole('option', { name: 'March 1996' }).click();
    await picker.locator('[data-date="1996-03-17"]').click();
    await expect.poll(() => picker.evaluate((element) => Reflect.get(element, 'value'))).toBe('1996-03-17');
  });

  it('keeps the popup open when Escape closes the choice, and closes it with the next one', async () => {
    const picker = page.locator('#picker');
    await picker.locator('[part="button"]').click();
    await picker.locator('[part="title-button"]').click();
    await picker.getByRole('listbox', { name: 'Months' }).waitFor();
    await page.keyboard.press('Escape');
    await picker.locator('[data-date="1996-03-17"]').waitFor();
    await page.keyboard.press('Escape');
    await expect.poll(() => picker.locator('[data-date="1996-03-17"]').isVisible()).toBe(false);
    expect(await picker.evaluate((element) => Reflect.get(element, 'value'))).toBe('1996-03-17');
  });
});
