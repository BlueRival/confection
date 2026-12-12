// The spec files: one beside each element, each testing that element alone. All run with one command, in parallel, as many files at once as the
// machine has processors. The elements of the source run in a DOM; the tokens and the fonts run in Node.
import os from 'node:os';
import { defineConfig } from 'vitest/config';
import { stencilSource } from './spec-support/stencil-source.ts';

export default defineConfig({
  test: {
    globalSetup: ['spec-support/global-setup.ts'],
    fileParallelism: true,
    maxWorkers: os.availableParallelism(),
    // The compiled components count for the source file they were compiled from, through their source maps.
    coverage: {
      provider: 'v8',
      include: ['.spec/compiled/**/*.js', 'src/**/*.ts'],
      exclude: ['src/**/*.spec.ts', 'src/**/*.samples.ts', 'src/**/*.d.ts', 'src/generated/**'],
      reporter: ['text-summary', 'json-summary', 'json'],
      reportsDirectory: 'coverage/elements',
    },
    projects: [
      { plugins: [stencilSource()], test: { name: 'source', include: ['src/**/*.spec.ts'], environment: 'happy-dom', setupFiles: ['spec-support/setup.ts'] } },
      { test: { name: 'builder', include: ['builder/**/*.spec.ts', 'spec-support/**/*.test.ts', 'framework-tests/**/*.spec.ts'], environment: 'node' } },
    ],
  },
});
