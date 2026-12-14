// The tests of the built library. They read dist, so they run after a whole build. A browser can take over ten seconds to start while the machine is busy,
// so the limit on the step that starts it only ends one that hangs. The same goes for a test: one of them runs the Angular compiler over all samples, which a
// busy machine slows down.
import { defineConfig } from 'vitest/config';

export default defineConfig({ test: { include: ['library-tests/**/*.test.ts'], hookTimeout: 60_000, testTimeout: 60_000 } });
