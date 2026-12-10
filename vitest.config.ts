// The tests of the builder. Each test file sits beside the module it tests.
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['builder/**/*.test.ts'],
    coverage: { provider: 'v8', include: ['builder/**/*.ts'], exclude: ['builder/**/*.test.ts'], reporter: ['text-summary', 'json-summary'] },
  },
});
