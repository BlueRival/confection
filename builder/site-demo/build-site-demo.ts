// The command that writes the demo of each brand of the website's page into site/pages/overview/public/demo/<brand>/, built by the command a user
// runs. Run it after a whole build (npm run build:all), so the demo shows the library as it is. Usage: npm run -s build:site-demo
import path from 'node:path';
import { commandBuild, writeDemos } from './write-demos.ts';

const root = path.resolve(import.meta.dirname, '..', '..');
console.log(
  (
    await writeDemos(path.join(root, 'site', 'pages', 'overview', 'public'), commandBuild(path.join(root, 'builder', 'compiled', 'confection.js')))
  ).join('\n'),
);
