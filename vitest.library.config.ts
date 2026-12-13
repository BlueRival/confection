// The tests of the built library. They read dist, so they run after a whole build.
import { defineConfig } from 'vitest/config';

export default defineConfig({ test: { include: ['library-tests/**/*.test.ts'] } });
