// Proves that a choice above a demo only shows a frame that is ready: a page that loads again loses what was written in it.
import type { Page } from 'playwright';

const MARK = 'loaded-before';

/** What a test loads in place of a demo that it does not look at. The page loads every demo, and each is a whole application: all of them in every engine is more than one machine can do. */
export const MOCK_DEMO = '<!doctype html><title>Mock</title><p id="mock-demo">A demo that this test does not look at.</p>';

/** Marks the page in every frame as it is now. */
export const markFrames = (page: Page): Promise<void> =>
  page.evaluate((mark) => {
    for (const { contentDocument } of document.querySelectorAll('iframe')) {
      contentDocument?.documentElement.setAttribute(`data-${mark}`, '');
    }
  }, MARK);

/** How many frames still hold the page that was marked. */
export const markedFrames = (page: Page): Promise<number> =>
  page.evaluate(
    (mark) =>
      [...document.querySelectorAll('iframe')].filter(({ contentDocument }) => contentDocument?.documentElement.hasAttribute(`data-${mark}`)).length,
    MARK,
  );
