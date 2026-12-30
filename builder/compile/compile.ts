// Compiles what every library shares, into builder/compiled: the command that users run, since Node does not run TypeScript from an installed package,
// the Stencil config, the runtimes of the wrappers, and the licenses. It takes milliseconds, so every build runs it. Usage: node builder/compile/compile.ts.
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import { BROWSER_MODULES, COMPILED_FOLDER, LICENSES_FILE, RUNTIMES_FOLDER } from '../pipeline/compiled-folder.ts';
import { removeInside } from '../pipeline/remove-tree.ts';
import { licensesText } from './licenses.ts';
import { writeRuntimes } from './runtimes.ts';
import { writeStencilConfig } from './stencil-config.ts';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const PACKAGES = path.join(ROOT, 'node_modules');

// The command, with the packages it needs left out: they are installed with it.
const writeCommand = (output: string) =>
  build({
    entryPoints: [path.join(ROOT, 'builder', 'command', 'confection.ts')],
    bundle: true,
    packages: 'external',
    format: 'esm',
    platform: 'node',
    target: 'node26',
    outfile: path.join(output, 'confection.js'),
    logLevel: 'warning',
  });

// The modules of the browser of a library. Storybook runs the preset in Node and the others in a browser.
const BROWSER = path.join(ROOT, 'builder', 'storybook');
const writeBrowser = (output: string) =>
  build({
    entryPoints: ['preset', 'menu', 'preview-settings', 'show-sample', 'token-pages', 'overview', 'events-page', 'charts-page'].map((name) =>
      path.join(BROWSER, `${name}.ts`),
    ),
    bundle: true,
    splitting: true,
    packages: 'external',
    format: 'esm',
    platform: 'neutral',
    external: ['node:*'],
    target: 'es2022',
    outdir: output,
    logLevel: 'warning',
  });

/** Writes everything that is compiled once into `output`. */
export async function compileAll(output: string): Promise<void> {
  fs.mkdirSync(output, { recursive: true });
  await Promise.all([
    writeCommand(output),
    writeStencilConfig(path.join(ROOT, 'stencil.hydrate.config.ts'), PACKAGES, output),
    writeBrowser(path.join(output, BROWSER_MODULES)),
    writeRuntimes(PACKAGES, path.join(output, RUNTIMES_FOLDER)),
  ]);
  fs.writeFileSync(path.join(output, LICENSES_FILE), licensesText(PACKAGES));
}

if (import.meta.main) {
  removeInside(path.join(ROOT, 'builder'), COMPILED_FOLDER);
  await compileAll(COMPILED_FOLDER);
}
