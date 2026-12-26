// The command that writes the demos of the website into the folder site, each built by the command a user runs. Run it after a whole build
// (npm run build:all), so the demos show the library as it is. Usage: npm run -s build:site-demo
import path from 'node:path';
import { writeSite } from './write-site.ts';

console.log((await writeSite(path.resolve(import.meta.dirname, '..', '..'))).join('\n'));
