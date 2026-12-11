// The tests of the built library in a browser, once for each way an application loads it. They read dist, so a whole build comes first. The limit
// on the step that loads the pages only ends a page that hangs, and there is none while a person watches, who ends it.
import { defineConfig } from 'vitest/config';
import { readShow } from './framework-tests/show.ts';

export default defineConfig({ test: { include: ['framework-tests/**/*.test.ts'], hookTimeout: readShow(process.env).watched ? 0 : 60_000 } });
