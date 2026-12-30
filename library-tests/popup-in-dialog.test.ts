// The popup of a date picker, a date range picker and a color picker inside a modal dialog, in each engine: the body of the dialog scrolls, and the popup
// must not be cut off by it.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const DIALOG = `${prefix}-modal-dialog`;
const FIELDS = ['date-picker', 'date-range-picker', 'color-picker'].map((name) => `${prefix}-${name}`);
const bodyOf = (tag: string): string => `<${DIALOG} heading="Choose" open><${tag} id="field" label="Choice"></${tag}></${DIALOG}>`;

interface Seen {
  readonly height: number;
  readonly inWindow: boolean;
  readonly hitAtTheEnd: string | undefined;
}

// Where the open popup is, and what a press on its last line would hit.
const seen = (page: Page): Promise<Seen> =>
  page.evaluate(() => {
    const field = document.querySelector('#field');
    const popup = field?.shadowRoot?.querySelector('[part="popup"]');
    if (!field || !popup) {
      throw new Error('the field has no popup');
    }
    const box = popup.getBoundingClientRect();
    return {
      height: box.height,
      inWindow: box.top >= 0 && box.bottom <= window.innerHeight,
      hitAtTheEnd: document.elementFromPoint(box.left + box.width / 2, box.bottom - 4)?.id,
    };
  });

describe.each(ENGINE_NAMES)('a popup inside a modal dialog in %s', (engine) => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  afterAll(() => browser.close());

  it.each(FIELDS)('shows the whole popup of %s, over the edge of the dialog', async (tag) => {
    const page = await openLibraryPage(browser, bodyOf(tag));
    // A window with room for the two months of a range under the field: the test is about the edge of the dialog, not about the edge of the window.
    await page.setViewportSize({ width: 1280, height: 1100 });
    await registerLibrary(page, [DIALOG, tag]);
    await page.evaluate(() => Object.assign(document.querySelector('#field') ?? {}, { open: true }));
    await expect.poll(async () => (await seen(page)).height).toBeGreaterThan(150);
    // The dialog opens with a motion, and the popup follows the field through it.
    await expect.poll(() => seen(page), { timeout: 4000 }).toMatchObject({ inWindow: true, hitAtTheEnd: 'field' });
    await page.close();
  });
});
