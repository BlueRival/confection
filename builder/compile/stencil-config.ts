// The Stencil config as one script that needs nothing but Stencil and esbuild. The generators of the wrappers are inside it, because as packages of an
// application they would ask for React and Vue to be installed.
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import type { Plugin } from 'esbuild';
import { replaceAll } from './runtimes.ts';

/** The helpers of the Angular wrappers, which the generator copies beside them. */
export const ANGULAR_HELPERS = 'angular-component-lib';

// The generator of the Angular wrappers finds its helpers beside its own script. In one script with the config they are in the folder that is built.
const HELPERS_FOLDER: readonly [string, string] = [`path.join(__dirname, '..', '${ANGULAR_HELPERS}')`, `path.resolve('${ANGULAR_HELPERS}')`];
const helpersOfTheBuild: Plugin = {
  name: 'helpers-of-the-build',
  setup: (esbuild) => {
    esbuild.onLoad({ filter: /angular-output-target[\\/]dist[\\/]index\.js$/ }, ({ path: file }) => ({
      contents: replaceAll(fs.readFileSync(file, 'utf8'), [HELPERS_FOLDER], file),
      loader: 'js',
    }));
  },
};

/** Writes the config and the helpers into `output`. `packages` is the node_modules folder with the generators. */
export async function writeStencilConfig(config: string, packages: string, output: string): Promise<void> {
  await build({
    entryPoints: [config],
    bundle: true,
    format: 'esm',
    platform: 'node',
    external: ['esbuild', '@stencil/core'],
    plugins: [helpersOfTheBuild],
    outfile: path.join(output, 'stencil.config.js'),
    logLevel: 'warning',
  });
  fs.cpSync(path.join(packages, '@stencil', 'angular-output-target', ANGULAR_HELPERS), path.join(output, ANGULAR_HELPERS), { recursive: true });
}
