// The tests that make a small build of their own with the command of the user (npm run test:minify): one with minify and obfuscate, and one with
// components of an application. The limit on the step that builds
// and loads the page only ends a step that hangs.
import { defineConfig } from 'vitest/config';

export default defineConfig({ test: { include: ['minify-tests/**/*.test.ts'], hookTimeout: 60_000 } });
