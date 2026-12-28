// A slider with one handle and with two in each engine: the keyboard, a press on the track, and what the form sends.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const SLIDER = `${readPrefix()}-slider`;
const BODY = `<form style="inline-size:400px">
  <${SLIDER} id="one" name="alert" label="Alert at" value="50" step="5" unit="%"></${SLIDER}>
  <${SLIDER} id="two" range name="stay" label="Length of stay" start="20" end="60" unit="days"></${SLIDER}>
</form>`;

const sent = (page: Page): Promise<string> =>
  page.evaluate(() =>
    [...new FormData(document.querySelector('form') ?? undefined)]
      .map(([name, value]) => `${name}=${typeof value === 'string' ? value : ''}`)
      .join(' '),
  );

// Presses the track at a share of its width.
const press = async (page: Page, slider: string, share: number): Promise<void> => {
  const box = await page.locator(`${slider} [part="track"]`).boundingBox();
  await page.mouse.click((box?.x ?? 0) + (box?.width ?? 0) * share, (box?.y ?? 0) + (box?.height ?? 0) / 2);
};

describe.each(ENGINE_NAMES)('a slider in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  beforeEach(async () => {
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [SLIDER]);
    return () => page.close();
  });
  afterAll(() => browser.close());

  it('with one handle sends one value, and with two handles two', async () => {
    await expect.poll(() => sent(page)).toBe('alert=50 stay-start=20 stay-end=60');
  });

  it('moves with the arrow keys, and stops one handle at the other', async () => {
    await page.locator('#one [part="input"]').press('ArrowRight');
    await page.locator('#two [part="start"]').press('End');
    await page.locator('#two [part="end"]').press('ArrowRight');
    await expect.poll(() => sent(page)).toBe('alert=55 stay-start=60 stay-end=61');
  });

  it('moves to a press on the track, and with two handles moves the closer one', async () => {
    await press(page, '#one', 0.5);
    await press(page, '#two', 0.98);
    await press(page, '#two', 0.02);
    await expect.poll(() => sent(page)).toBe('alert=50 stay-start=0 stay-end=100');
  });
});
