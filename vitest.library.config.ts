// The tests of the built library. They read dist, so they run after a whole build. A browser can take over ten seconds to start while the machine is busy,
// so the limit on the step that starts it only ends one that hangs. The same goes for a test: one of them compiles every types file of the library, which a
// busy machine slows down. A wait for a page to show a change has the same limit: with three browsers busy, one read of a page can take over a second.
import { configDefaults, defineConfig } from 'vitest/config';

// Temporary folders go in /tmp, as on Linux, where it is only 1 level below the root. A test that names the temporary folder itself as the base of a
// removal then fails here too, not only on Linux.
const shared = {
  env: { TMPDIR: '/tmp' },
  hookTimeout: 60_000,
  testTimeout: 60_000,
  expect: { poll: { timeout: 30_000 } },
};
const SPEED = 'library-tests/**/*.speed.test.ts';

// A test that measures time runs after all the others, one file at a time, so that it does not measure them too.
export default defineConfig({
  test: {
    projects: [
      {
        test: {
          ...shared,
          name: 'library',
          include: ['library-tests/**/*.test.ts'],
          exclude: [...configDefaults.exclude, SPEED],
          sequence: { groupOrder: 0 },
        },
      },
      { test: { ...shared, name: 'speed', include: [SPEED], fileParallelism: false, sequence: { groupOrder: 1 } } },
    ],
  },
});
