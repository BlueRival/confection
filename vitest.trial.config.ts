// The trial applications (npm run test:trial). The limit on the step that makes them only ends a step that hangs.
import { defineConfig } from 'vitest/config';

export default defineConfig({ test: { include: ['trial-apps/*.test.ts'], hookTimeout: 300_000 } });
