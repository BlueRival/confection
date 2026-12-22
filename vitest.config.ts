// The tests of the builder. Each test file sits beside the module it tests. A run with coverage fails below the floors: 90 percent of the lines and
// of the functions, and for statements and branches the share measured, which is raised when it rises.
import fs from 'node:fs';
import { defineConfig } from 'vitest/config';

// The floors of the coverage only go up: spec-support/write-metrics.ts raises them in metrics.json.
const floors = JSON.parse(fs.readFileSync('metrics.json', 'utf8')).coverage.builder;

// The coverage does not reach code that runs in a browser, nor the release scripts that release-tests/commands.test.mts runs as commands. framework-tests/match-font.test.ts tests measure-fonts.ts, and library-tests/docs-site.test.ts
// tests the script of the documentation site.
// Temporary folders go in /tmp, as on Linux, where it is only 1 level below the root. A test that names the temporary folder itself as the base of a
// removal then fails here too, not only on Linux.
export default defineConfig({
  test: {
    include: ['builder/**/*.test.ts', 'release-tests/**/*.test.mts', 'lint/**/*.test.mts'],
    env: { TMPDIR: '/tmp' },
    coverage: {
      provider: 'v8',
      include: ['builder/**/*.ts', '.github/scripts/*.mts', 'lint/*.mts'],
      exclude: [
        'builder/**/*.test.ts',
        'lint/**/*.test.mts',
        'builder/**/*.spec.ts',
        'builder/compiled/**',
        'builder/font-match/measure-fonts.ts',
        'builder/docs-site/browser/**',
        '.github/scripts/change-scope.mts',
        '.github/scripts/publish-tag.mts',
        '.github/scripts/release-order.mts',
        '.github/scripts/rerun.mts',
        '.github/scripts/version-above.mts',
        '.github/scripts/waited-for-order.mts',
        '.github/scripts/retry.mts',
        '.github/scripts/queue-head.mts',
        '.github/scripts/checks.mts',
        '.github/scripts/release-source.mts',
        '.github/scripts/test-time.mts',
        '.github/scripts/release-time.mts',
      ],
      reporter: ['text-summary', 'json-summary'],
      thresholds: floors,
    },
  },
});
