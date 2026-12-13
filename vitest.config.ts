// The tests of the builder. Each test file sits beside the module it tests. A run with coverage fails below the floors: 90 percent of the lines and
// of the functions, and for statements and branches the share measured, which is raised when it rises.
import { defineConfig } from 'vitest/config';

// measure-fonts.ts runs in a browser, where the coverage does not reach. framework-tests/match-font.test.ts tests it.
export default defineConfig({
  test: {
    include: ['builder/**/*.test.ts'],
    coverage: { provider: 'v8', include: ['builder/**/*.ts'], exclude: ['builder/**/*.test.ts', 'builder/**/*.spec.ts', 'builder/compiled/**', 'builder/font-match/measure-fonts.ts'], reporter: ['text-summary', 'json-summary'], thresholds: { lines: 97, functions: 97, statements: 95, branches: 90 } },
  },
});
