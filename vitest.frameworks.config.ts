// The tests of the built library in a browser, once for each way an application loads it, and all of it once in each engine, side by side. They read dist,
// so a whole build comes first. The limit on the step that loads the pages only ends a page that hangs, and there is none while a person watches, who ends it.
import { defineConfig } from 'vitest/config';
import { readShow } from './framework-tests/show.ts';
import { ENGINE_NAMES } from './library-tests/engines.ts';

const hookTimeout = readShow(process.env).watched ? 0 : 600_000;

// Finding the closest font of the stock is a command for whoever writes a config, not a part of the library, so it runs once, in the browser the command uses.
// One of its tests starts that browser itself, so the limit on a test is the one on a step that loads a page.
const MATCH_FONT = 'framework-tests/match-font.test.ts';

export default defineConfig({
  test: {
    projects: [
      ...ENGINE_NAMES.map((engine) => ({ test: { name: engine, include: ['framework-tests/**/*.test.ts'], exclude: [MATCH_FONT], hookTimeout, provide: { engine } } })),
      { test: { name: 'match-font', include: [MATCH_FONT], hookTimeout, testTimeout: hookTimeout } },
    ],
  },
});
