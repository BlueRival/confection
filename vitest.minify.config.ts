// The spot check of the library built with minify and obfuscate (npm run test:minify). It makes its own small build. The limit on the step that builds
// and loads the page only ends a step that hangs.
import { defineConfig } from 'vitest/config';

export default defineConfig({ test: { include: ['minify-tests/**/*.test.ts'], hookTimeout: 60_000 } });
