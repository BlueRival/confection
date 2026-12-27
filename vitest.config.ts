// The tests of the builder. Each test file sits beside the module it tests. A run with coverage fails below the floors: 90 percent of the lines and
// of the functions, and for statements and branches the share measured, which is raised when it rises.
import fs from 'node:fs';
import { defineConfig } from 'vitest/config';

// The floors of the coverage only go up: spec-support/write-metrics.ts raises them in metrics.json.
const floors = JSON.parse(fs.readFileSync('metrics.json', 'utf8')).coverage.builder;

// The coverage does not reach code that runs in a browser or inside Storybook. framework-tests/match-font.test.ts tests measure-fonts.ts, and
// library-tests/storybook.test.ts tests the modules of builder/storybook.
// Temporary folders go in /tmp, as on Linux, where it is only 1 level below the root. A test that names the temporary folder itself as the base of a
// removal then fails here too, not only on Linux.
export default defineConfig({
  test: {
    include: ['builder/**/*.test.ts', 'release-tests/**/*.test.mts', 'lint/**/*.test.mts'],
    env: { TMPDIR: '/tmp' },
    coverage: {
      // A run empties its folder first, and the component tests run at the same time: neither folder holds the other.
      reportsDirectory: 'coverage/builder',
      provider: 'v8',
      include: ['builder/**/*.ts', 'lint/*.mts'],
      exclude: [
        'builder/**/*.test.ts',
        'lint/**/*.test.mts',
        'builder/**/*.spec.ts',
        'builder/compiled/**',
        'builder/font-match/measure-fonts.ts',
        'builder/storybook/!(sample-code|format-html|format-css|html-parts).ts',
      ],
      reporter: ['text-summary', 'json-summary', 'lcovonly'],
      thresholds: floors,
    },
  },
});
