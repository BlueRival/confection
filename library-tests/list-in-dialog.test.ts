// The list of a combobox, a multiselect and a time picker inside a modal dialog, in each engine: the body of the dialog scrolls, and the list must not be
// cut off by it.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const DIALOG = `${prefix}-modal-dialog`;
const FIELDS = ['combobox', 'multiselect', 'time-picker'].map((name) => `${prefix}-${name}`);
const OPTIONS = ['Records', 'Storefront', 'Billing', 'Support', 'Research', 'Design'].map((label) => ({
  value: label.toLowerCase(),
  label: `${label} team`,
}));
const bodyOf = (tag: string): string => `<${DIALOG} heading="Choose" open><${tag} id="field" label="Team"></${tag}></${DIALOG}>`;

interface Seen {
  readonly height: number;
  readonly inWindow: boolean;
  readonly hitAtTheEnd: string | undefined;
  readonly underTheField: boolean;
  readonly asWide: boolean;
}

// Where the open list is, and what a press on its last line would hit.
const seen = (page: Page): Promise<Seen> =>
  page.evaluate(() => {
    const field = document.querySelector('#field');
    const popup = field?.shadowRoot?.querySelector('[part="popup"]');
    const control = field?.shadowRoot?.querySelector('[part="control"]');
    if (!field || !popup || !control) {
      throw new Error('the field has no list');
    }
    const [box, anchor] = [popup.getBoundingClientRect(), control.getBoundingClientRect()];
    return {
      height: box.height,
      inWindow: box.top >= 0 && box.bottom <= window.innerHeight,
      hitAtTheEnd: document.elementFromPoint(box.left + box.width / 2, box.bottom - 4)?.id,
      underTheField: box.top >= anchor.bottom || box.bottom <= anchor.top,
      asWide: Math.abs(box.width - anchor.width) < 1,
    };
  });

describe.each(ENGINE_NAMES)('a list inside a modal dialog in %s', (engine) => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  afterAll(() => browser.close());

  it.each(FIELDS)('shows the whole list of %s, over the edge of the dialog', async (tag) => {
    const page = await openLibraryPage(browser, bodyOf(tag));
    await registerLibrary(page, [DIALOG, tag]);
    await page.evaluate((options) => Object.assign(document.querySelector('#field') ?? {}, { options, open: true }), OPTIONS);
    await expect.poll(async () => (await seen(page)).height).toBeGreaterThan(150);
    // The dialog opens with a motion, and the list follows the field through it.
    await expect.poll(() => seen(page), { timeout: 4000 }).toMatchObject({ inWindow: true, hitAtTheEnd: 'field', underTheField: true, asWide: true });
    await page.close();
  });
});
