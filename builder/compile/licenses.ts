// The licenses of the software that is inside a built library. Each of them asks that its text goes with every copy.
import fs from 'node:fs';
import path from 'node:path';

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

const HEADER = 'This library contains code of the software below. The license of each font is in the folder of the font.\n';

/** The text with the license of every package. `packages` is the node_modules folder with the packages. */
export function licensesText(packages: string): string {
  const parts = [...PACKAGES].flatMap(([name, files]) => [`\n${'='.repeat(80)}\n${name}\n${'='.repeat(80)}\n`, ...files.map((file) => fs.readFileSync(path.join(packages, name, file), 'utf8').trimEnd() + '\n')]);
  return [HEADER, ...parts].join('\n');
}
