// The trial applications (npm run test:trial), in two halves that a pull request runs on a machine each. The limit on the step that makes them only ends
// a step that hangs.
import { defineConfig } from 'vitest/config';

const TESTS = 'trial-apps/trial-apps.test.ts';
const half = (name: string, applications: readonly string[], include: readonly string[]) => ({
  test: { name, include: [...include], hookTimeout: 300_000, provide: { applications: [...applications] } },
});

export default defineConfig({
  test: {
    projects: [
      half('angular-ember-html-solid1', ['angular', 'ember', 'html', 'solid1'], [TESTS]),
      half('react-vue-astro-solid', ['react', 'vue', 'astro', 'solid'], [TESTS, 'trial-apps/use-app.test.ts']),
    ],
  },
});
