import path from 'node:path';
import react from '@vitejs/plugin-react';

// The application, and the example of the project page beside it (example.html), which the trial puts into example/.
const page = (name) => path.join(import.meta.dirname, name);

export default { plugins: [react()], build: { rolldownOptions: { input: [page('index.html'), page('example.html')] } } };
