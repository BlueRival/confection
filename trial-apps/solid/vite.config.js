import path from 'node:path';
import solid from 'vite-plugin-solid';

// The application, and the example of the project page beside it (example.html), which the trial puts into example/.
const page = (name) => path.join(import.meta.dirname, name);

export default { plugins: [solid()], build: { rolldownOptions: { input: [page('index.html'), page('example.html')] } } };
