// The lightbox in each engine: it opens from the page, keeps the focus, shows the whole item, enlarges a picture, fills the screen, and gives the focus back.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const TAG = `${readPrefix()}-lightbox`;
const PICTURE = '<svg viewBox="0 0 600 400" role="img" aria-label="Plan" data-caption="The ground floor."><rect width="600" height="400"/></svg>';
const FORM = '<form aria-label="Question"><input id="field" value="abc"><button type="button" id="ask">Ask</button></form>';
const BODY = `<button class="view" id="first">See the plan</button><button class="view" id="second">Ask</button>
  <${TAG} trigger=".view" label="The office">${PICTURE}${FORM}</${TAG}>`;

describe.each(ENGINE_NAMES)('the lightbox in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  const current = (): Promise<string | null> => page.locator(TAG).getAttribute('current');
  const part = (name: string) => page.locator(`${TAG} [part="${name}"]`);
  // What has the focus, by its id or its part, looking through shadow roots.
  const focused = (): Promise<string> =>
    page.evaluate(() => {
      let active = document.activeElement;
      while (active?.shadowRoot?.activeElement) {
        active = active.shadowRoot.activeElement;
      }
      return active?.id || active?.getAttribute('part') || active?.localName || '';
    });

  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [TAG, `${readPrefix()}-modal-dialog`]);
  });
  afterAll(() => browser.close());

  beforeEach(async () => {
    await page.setViewportSize({ width: 1000, height: 700 });
    await page.keyboard.press('Escape');
    await expect.poll(current).toBe('0');
  });

  it('opens from the page, takes the focus, and gives it back when Escape closes it', async () => {
    await page.locator('#first').click();
    await expect.poll(focused).toBe('next-button');
    expect(await page.getByRole('dialog', { name: 'The office: 1 of 2' }).count()).toBe(1);
    await page.keyboard.press('Escape');
    await expect.poll(focused).toBe('first');
    expect(await current()).toBe('0');
  });

  it('keeps Tab inside, through the item and the buttons', async () => {
    await page.locator('#second').click();
    await expect.poll(focused).toBe('next-button');
    const seen = new Set<string>();
    for (const _step of Array.from({ length: 8 })) {
      await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab');
      seen.add(await focused());
    }
    expect([...seen]).toEqual(expect.arrayContaining(['field', 'ask', 'previous-button', 'close-button']));
    expect([...seen].filter((name) => name === 'first' || name === 'second')).toEqual([]);
  });

  it('gives the arrow keys to a field in the item, and moves with them elsewhere', async () => {
    await page.locator('#second').click();
    await expect.poll(focused).toBe('next-button');
    await page.locator('#field').press('ArrowLeft');
    expect(await current()).toBe('2');
    await part('previous-button').press('ArrowLeft');
    await expect.poll(current).toBe('1');
  });

  it.each([
    [1000, 700],
    [340, 640],
    [740, 340],
  ])('shows the whole picture and its buttons in a window of %i by %i', async (width, height) => {
    await page.setViewportSize({ width, height });
    await page.locator('#first').click();
    await expect.poll(focused).toBe('next-button');
    await expect.poll(async () => (await page.locator(`${TAG} > svg`).boundingBox())?.width).toBeLessThan(width);
    for (const box of [await page.locator(`${TAG} > svg`).boundingBox(), await part('next-button').boundingBox()]) {
      expect(box?.x).toBeGreaterThanOrEqual(0);
      expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(width);
      expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(height);
      expect(box?.height).toBeGreaterThan(30);
    }
  });

  it('enlarges the picture around its middle, and moves it with the arrow keys', async () => {
    await page.locator('#first').click();
    const scrolled = (): Promise<number[]> =>
      part('stage').evaluate((stage) => [stage.scrollLeft, stage.scrollTop, stage.clientWidth, stage.scrollWidth]);
    await part('stage').dblclick();
    await expect.poll(async () => (await scrolled())[3]).toBeGreaterThan(1500);
    const [left = 0, , view = 0, all = 0] = await scrolled();
    expect(Math.abs(left + view / 2 - all / 2)).toBeLessThan(3);
    await page.keyboard.press('ArrowRight');
    await expect.poll(async () => (await scrolled())[0]).toBeGreaterThan(left + 40);
    expect(await current()).toBe('1');
    await part('next-button').click();
    await expect.poll(current).toBe('2');
  });
});
