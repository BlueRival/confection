// Proves that a choice above a demo only shows a frame that is ready: a page that loads again loses what was written in it.
import fs from 'node:fs';
import path from 'node:path';
import type { Page } from 'playwright';
import { z } from 'zod';

const MARK = 'loaded-before';

/** What a test loads in place of a demo that it does not look at. The page loads every demo, and each is a whole application: all of them in every engine is more than one machine can do. */
export const MOCK_DEMO = '<!doctype html><title>Mock</title><p id="mock-demo">A demo that this test does not look at.</p>';

const BRANDS = path.resolve(import.meta.dirname, '..', 'site', 'pages', 'overview', 'public', 'brands');
const brandSchema = z.object({ theme: z.object({ default: z.enum(['dark', 'light']) }).default({ default: 'light' }) });

/** Dark or light, as the brand file of a theme names it. */
export const modeOf = (brand: string): 'dark' | 'light' =>
  brandSchema.parse(JSON.parse(fs.readFileSync(path.join(BRANDS, `${brand}.json`), 'utf8'))).theme.default;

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
