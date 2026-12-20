// The tests of the builder. Each test file sits beside the module it tests. A run with coverage fails below the floors: 90 percent of the lines and
// of the functions, and for statements and branches the share measured, which is raised when it rises.
import { defineConfig } from 'vitest/config';

// The coverage does not reach code that runs in a browser, nor the release scripts that release-tests/commands.test.mts runs as commands. framework-tests/match-font.test.ts tests measure-fonts.ts, and library-tests/docs-site.test.ts
// tests the script of the documentation site.
// Temporary folders go in /tmp, as on Linux, where it is only 1 level below the root. A test that names the temporary folder itself as the base of a
// removal then fails here too, not only on Linux.
export default defineConfig({
  test: {
    include: ['builder/**/*.test.ts', 'release-tests/**/*.test.mts'],
    env: { TMPDIR: '/tmp' },
    coverage: { provider: 'v8', include: ['builder/**/*.ts', '.github/scripts/*.mts'], exclude: ['builder/**/*.test.ts', 'builder/**/*.spec.ts', 'builder/compiled/**', 'builder/font-match/measure-fonts.ts', 'builder/docs-site/browser/**', '.github/scripts/change-scope.mts', '.github/scripts/publish-tag.mts', '.github/scripts/release-order.mts', '.github/scripts/rerun.mts'], reporter: ['text-summary', 'json-summary'], thresholds: { lines: 99.25, functions: 99.35, statements: 97.9, branches: 92.7 } },
  },
});
