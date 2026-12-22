// The trial applications (npm run test:trial). The limit on the step that makes them only ends a step that hangs. The setup draws a blurred shadow in
// WebKit first (library-tests/blurred-shadow.ts).
import { defineConfig } from 'vitest/config';

export default defineConfig({ test: { include: ['trial-apps/*.test.ts'], globalSetup: ['library-tests/warm-blur.ts'], hookTimeout: 300_000 } });
