// The contact sheet read aloud by Orca, the screen reader of Linux, in containers (npm run test:screen-reader). It needs Docker and a whole build
// (npm run build:all), and is not part of npm test. The limit only ends a run that hangs: the first run also makes the image of the container.
import { defineConfig } from 'vitest/config';

export default defineConfig({ test: { include: ['screen-reader-tests/**/*.test.ts'], hookTimeout: 900_000 } });
