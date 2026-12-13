// The tests of the built library. They read dist, so they run after a whole build. A browser can take over ten seconds to start while the machine is busy,
// so the limit on the step that starts it only ends one that hangs.
import { defineConfig } from 'vitest/config';

export default defineConfig({ test: { include: ['library-tests/**/*.test.ts'], hookTimeout: 60_000 } });
