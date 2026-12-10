// The tests of the built library in a browser, once for each way an application loads it. They read dist, so a whole build comes first. The limit
// on the step that loads the pages only ends a page that hangs.
import { defineConfig } from 'vitest/config';

export default defineConfig({ test: { include: ['framework-tests/**/*.test.ts'], hookTimeout: 60_000 } });
