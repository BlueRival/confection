// The tests of the built library in a browser, once for each way an application loads it, and all of it once in each engine, side by side. They read dist,
// so a whole build comes first. A page that hangs is ended by the limit on each page (framework-tests/load-page.ts). The step that loads the pages
// loads them a few at a time, so its time grows with the number of pages on a machine with few processors: its limit only ends a step that hangs
// outside a page. There is no limit while a person watches, who ends it.
import { defineConfig } from 'vitest/config';
import { readShow } from './framework-tests/show.ts';
import { ENGINE_NAMES } from './library-tests/engines.ts';

const hookTimeout = readShow(process.env).watched ? 0 : 600_000;
const pageTimeout = readShow(process.env).watched ? 0 : 60_000;

// Finding the closest font of the stock is a command for whoever writes a config, not a part of the library, so it runs once, in the browser the command uses.
// One of its tests starts that browser itself, so the limit on a test is the one on a page.
const MATCH_FONT = 'framework-tests/match-font.test.ts';

export default defineConfig({
  test: {
    // WebKit draws a blurred shadow once before the pages load (library-tests/blurred-shadow.ts).
    globalSetup: ['library-tests/warm-blur.ts'],
    projects: [
      ...ENGINE_NAMES.map((engine) => ({
        test: { name: engine, include: ['framework-tests/**/*.test.ts'], exclude: [MATCH_FONT], hookTimeout, provide: { engine } },
      })),
      { test: { name: 'match-font', include: [MATCH_FONT], hookTimeout: pageTimeout, testTimeout: pageTimeout } },
    ],
  },
});
