// The tests of the builder. Each test file sits beside the module it tests. A run with coverage fails below the floors: 90 percent of the lines and
// of the functions, and for statements and branches the share measured, which is raised when it rises.
import { defineConfig } from 'vitest/config';

// The coverage does not reach code that runs in a browser. framework-tests/match-font.test.ts tests measure-fonts.ts, and library-tests/docs-site.test.ts
// tests the script of the documentation site.
// Temporary folders go in /tmp, as on Linux, where it is only 1 level below the root. A test that names the temporary folder itself as the base of a
// removal then fails here too, not only on Linux.
export default defineConfig({
  test: {
    include: ['builder/**/*.test.ts'],
    env: { TMPDIR: '/tmp' },
    coverage: { provider: 'v8', include: ['builder/**/*.ts'], exclude: ['builder/**/*.test.ts', 'builder/**/*.spec.ts', 'builder/compiled/**', 'builder/font-match/measure-fonts.ts', 'builder/docs-site/browser/**'], reporter: ['text-summary', 'json-summary'], thresholds: { lines: 99.2, functions: 99.3, statements: 97.8, branches: 92.5 } },
  },
});
