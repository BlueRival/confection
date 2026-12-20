// The licenses of the software that is inside a built library. Each of them asks that its text goes with every copy.
import fs from 'node:fs';
import { findPackageJSON } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

/** The packages with code in a library, and the files of each that hold its license. The folder of every font has its own license file. */
const PACKAGES: ReadonlyMap<string, readonly string[]> = new Map([
  ['@stencil/core', ['LICENSE']],
  ['@stencil/react-output-target', ['LICENSE.md']],
  ['@stencil/vue-output-target', ['LICENSE.md']],
  ['@stencil/angular-output-target', ['LICENSE.md']],
  ['@lit/react', ['LICENSE']],
  ['echarts', ['LICENSE', 'NOTICE']],
  ['zrender', ['LICENSE']],
  ['tslib', ['LICENSE.txt']],
]);

/** The packages above that are installed for another package of them and not for Confection itself. That package decides the version and the place. */
const INSTALLED_FOR: ReadonlyMap<string, string> = new Map([['tslib', 'echarts']]);

const HEADER = 'This library contains code of the software below. The license of each font is in the folder of the font.\n';

// The folder of a package under `packages`, or where the package that it is installed for finds it.
function folderOf(packages: string, name: string): string {
  const user = INSTALLED_FOR.get(name);
  if (user === undefined) {
    return path.join(packages, name);
  }
  const file = findPackageJSON(name, pathToFileURL(path.join(packages, user, 'package.json')));
  if (file === undefined) {
    throw new Error(`${user} does not find its package ${name}`);
  }
  return path.dirname(file);
}

/** The text with the license of every package. `packages` is the node_modules folder with the packages. */
export function licensesText(packages: string): string {
  const parts = [...PACKAGES].flatMap(([name, files]) => [
    `\n${'='.repeat(80)}\n${name}\n${'='.repeat(80)}\n`,
    ...files.map((file) => fs.readFileSync(path.join(folderOf(packages, name), file), 'utf8').trimEnd() + '\n'),
  ]);
  return [HEADER, ...parts].join('\n');
}
