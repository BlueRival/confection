// The tests of the builder. Each test file sits beside the module it tests. A run with coverage fails below the floors: 90 percent of the lines and
// of the functions, and for statements and branches the share measured, which is raised when it rises.
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['builder/**/*.test.ts'],
    coverage: { provider: 'v8', include: ['builder/**/*.ts'], exclude: ['builder/**/*.test.ts', 'builder/**/*.spec.ts'], reporter: ['text-summary', 'json-summary'], thresholds: { lines: 90, functions: 90, statements: 86, branches: 71 } },
  },
});
