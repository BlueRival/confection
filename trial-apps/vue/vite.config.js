import path from 'node:path';
import vue from '@vitejs/plugin-vue';

// The application, and the example of the project page beside it (example.html), which the trial puts into example/.
const page = (name) => path.join(import.meta.dirname, name);

export default { plugins: [vue()], build: { rolldownOptions: { input: [page('index.html'), page('example.html')] } } };
