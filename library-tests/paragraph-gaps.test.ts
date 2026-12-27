// The space between paragraphs: their own in running text, and that of the layout, once, where a layout gives its children a gap.
import type { Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const TWO = `<p class="${prefix}-paragraph">One</p><p class="${prefix}-paragraph">Two</p>`;
const LAYOUTS = {
  text: '',
  stack: `${prefix}-stack`,
  'tight stack': `${prefix}-stack ${prefix}-stack--tight`,
  page: `${prefix}-document-page__body`,
};

describe.each(ENGINE_NAMES)('in %s', (engine) => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  afterAll(() => browser.close());

  it('two paragraphs have the space of the text or of the layout, never both', async () => {
    const page = await openLibraryPage(
      browser,
      Object.values(LAYOUTS)
        .map((name) => `<div class="${name}">${TWO}</div>`)
        .join(''),
    );
    await registerLibrary(page, []);
    const spaces = await page.locator('body > div').evaluateAll((layouts) =>
      layouts.map((layout) => {
        const [one, two] = Array.from(layout.children, (child) => child.getBoundingClientRect());
        return { space: Math.round((two?.top ?? 0) - (one?.bottom ?? 0)), gap: Number.parseFloat(getComputedStyle(layout).rowGap) || 0 };
      }),
    );
    const [text, ...layouts] = spaces;
    expect(text?.space).toBeGreaterThan(0);
    expect(layouts.map(({ space }) => space)).toEqual(layouts.map(({ gap }) => Math.round(gap)));
    expect(Math.min(...layouts.map(({ gap }) => gap))).toBeGreaterThan(0);
  });
});
