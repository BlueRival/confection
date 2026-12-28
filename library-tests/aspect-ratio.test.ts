// The shapes in each engine: the box, the image and the video embed keep them at every width, and the content fills them.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const PREFIX = readPrefix();
const TAGS = ['aspect-ratio', 'image', 'video-embed'].map((name) => `${PREFIX}-${name}`);
const SHAPES = [
  ['16x9', 16 / 9],
  ['9x16', 9 / 16],
  ['5x2', 5 / 2],
] as const;
// A drawing with a small size of its own, which must not decide the size of the box.
const PICTURE = '<svg width="40" height="40" viewBox="0 0 40 40" role="img" aria-label="Square"><rect width="40" height="40"/></svg>';
const BODY = SHAPES.flatMap(([shape]) => TAGS.map((tag) => `<${tag} ratio="${shape}">${PICTURE}</${tag}>`)).join('');

describe.each(ENGINE_NAMES)('the shapes in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, TAGS);
  });
  afterAll(() => browser.close());

  it.each([1100, 700, 340])('are the same in all three components at %i px, and the content fills them', async (width) => {
    await page.setViewportSize({ width, height: 900 });
    for (const [shape, ratio] of SHAPES) {
      for (const tag of TAGS) {
        const box = await page.locator(`${tag}[ratio="${shape}"] > svg`).evaluate((content) => {
          const { width: across, height: down } = content.getBoundingClientRect();
          return { across, ratio: across / down, page: document.body.clientWidth };
        });
        expect(Math.abs(box.ratio / ratio - 1), `${tag} ${shape}`).toBeLessThan(0.02);
        expect(box.across, `${tag} ${shape}`).toBeGreaterThan(box.page * 0.8);
      }
    }
  });
});
