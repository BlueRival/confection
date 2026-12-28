import { transformAsync } from '@babel/core';
import { ember, extensions } from '@embroider/vite';
import path from 'node:path';
import { defineConfig } from 'vite';

// The Ember compiler is a plugin of Babel. The Vite plugin that Ember's own template uses for Babel does the same as these lines.
const babel = {
  name: 'babel',
  async transform(code, id) {
    const [file] = id.split('?');
    if (!extensions.some((extension) => file.endsWith(extension))) {
      return null;
    }
    const result = await transformAsync(code, { filename: file, sourceMaps: true });
    return { code: result.code, map: result.map };
  },
};

// The application, and the example of the project page beside it (example.html), which the trial puts into example/.
const page = (name) => path.join(import.meta.dirname, name);

export default defineConfig({ plugins: [ember(), babel], build: { rolldownOptions: { input: [page('index.html'), page('example.html')] } } });
