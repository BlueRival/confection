// The builder of the library: it reads a config and builds what the Stencil build needs (build-library.ts). The Stencil build then compiles,
// tree-shakes, and minifies the library. Usage: node builder/build.ts [config.json]. Without a file the config is {}.
import path from 'node:path';
import { buildLibrary } from './build-library.ts';
import { readConfig } from './config/read-config.ts';

const { config, references } = readConfig(process.argv[2], process.cwd());
if (config.components.length > 0) {
  throw new Error('This build compiles the source in its place. Use the command confection build for a config with components of its own.');
}
for (const line of await buildLibrary(path.resolve(import.meta.dirname, '..'), config, references)) {
  console.log(line);
}
