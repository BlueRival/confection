import { defineConfig } from 'astro/config';
import confection from 'design-system/astro';

export default defineConfig({
  integrations: [confection()],
  // Every page is one file, as in the other trial applications: index.html and example.html.
  build: { format: 'file' },
});
