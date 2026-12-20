// The builder of the library: it reads a config and builds what the Stencil build needs (build-library.ts). The Stencil build then compiles,
// tree-shakes, and minifies the library. Usage: node builder/build.ts [config.json]. Without a file the config is {}.
import fs from 'node:fs';
import path from 'node:path';
import { buildLibrary } from './build-library.ts';
import { parseConfig } from './config/parse-config.ts';

const file = process.argv[2];
const config = parseConfig(file === undefined ? {} : JSON.parse(fs.readFileSync(file, 'utf8')));
for (const line of await buildLibrary(path.resolve(import.meta.dirname, '..'), config)) {
  console.log(line);
}
