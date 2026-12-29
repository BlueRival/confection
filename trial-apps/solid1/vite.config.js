import path from 'node:path';
import solid from 'vite-plugin-solid';

// The application, and beside it (example.html) the example of the project page as an application on SolidJS 1 writes it (example/main.jsx).
const page = (name) => path.join(import.meta.dirname, name);

export default { plugins: [solid()], build: { rolldownOptions: { input: [page('index.html'), page('example.html')] } } };
