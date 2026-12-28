// Plain text in each engine: columns stay aligned, a long line scrolls or wraps, and the keyboard reaches text that scrolls.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const TEXT = `${readPrefix()}-plain-text`;
const LONG = 'one two three '.repeat(12);
const BODY = `<div style="width: 300px">
  <${TEXT} id="fits">a   1\n  bb  2</${TEXT}>
  <${TEXT} id="scrolls" label="Log">${LONG}</${TEXT}>
  <${TEXT} id="wraps" wrap bordered>${LONG}${'x'.repeat(200)}</${TEXT}>
</div>`;

describe.each(ENGINE_NAMES)('plain text in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [TEXT]);
  });
  afterAll(() => browser.close());

  const facts = (id: string) =>
    page.locator(`#${id} [part="base"]`).evaluate((pre) => {
      const { borderTopWidth } = getComputedStyle(pre);
      return { over: pre.scrollWidth - pre.clientWidth, height: pre.clientHeight, border: borderTopWidth };
    });

  it('has no border and no stop of the Tab key when its text fits', async () => {
    const { over, border } = await facts('fits');
    expect([over, border]).toEqual([0, '0px']);
    expect(await page.locator('#fits [part="base"]').getAttribute('tabindex')).toBeNull();
  });

  it('scrolls a long line by the keyboard, and stays one line high', async () => {
    const [short, long] = [await facts('fits'), await facts('scrolls')];
    expect(long.over).toBeGreaterThan(100);
    expect(long.height).toBeLessThan(short.height);
    const region = page.getByRole('region', { name: 'Log' });
    await expect.poll(() => region.getAttribute('tabindex')).toBe('0');
    await region.focus();
    expect(await page.evaluate(() => document.activeElement?.id)).toBe('scrolls');
    // The WebKit of the tests scrolls no box by the keyboard, not even one of a plain page. Safari does.
    if (engine !== 'webkit') {
      await page.keyboard.press('ArrowRight');
      await expect.poll(() => region.evaluate((one) => one.scrollLeft)).toBeGreaterThan(0);
    }
  });

  it('wraps every line with the setting for it, also a word wider than the box, and has a border with the setting for that', async () => {
    const { over, height, border } = await facts('wraps');
    expect(over).toBeLessThanOrEqual(0);
    expect(height).toBeGreaterThan(100);
    expect(border).not.toBe('0px');
  });
});
