// The runtimes of the React and Vue wrappers. The packages they come from are generators that need React and Vue to be installed, whichever framework an
// application uses. So the few functions that the wrappers call go into the library itself, with their types, and the library depends on nothing.
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

/** A types file of a runtime: where it is in the packages, its name in the library, and the replacements that make it stand alone. */
interface TypesFile {
  readonly from: string;
  readonly to: string;
  readonly replace: readonly (readonly [string, string])[];
}

/** The runtime of one framework: the function that the wrappers call, the package it is from, and its types. */
interface Runtime {
  readonly framework: string;
  readonly module: string;
  readonly calls: string;
  readonly types: readonly TypesFile[];
}

const RUNTIMES: readonly Runtime[] = [
  {
    framework: 'react',
    module: '@stencil/react-output-target/runtime',
    calls: 'createComponent',
    types: [
      { from: '@stencil/react-output-target/dist/runtime/index.d.ts', to: 'runtime.d.ts', replace: [["'@lit/react'", "'./lit-react.js'"]] },
      {
        from: '@stencil/react-output-target/dist/runtime/create-component.d.ts',
        to: 'create-component.d.ts',
        replace: [["'@lit/react'", "'./lit-react.js'"]],
      },
      { from: '@lit/react/create-component.d.ts', to: 'lit-react.d.ts', replace: [['//# sourceMappingURL=create-component.d.ts.map', '']] },
    ],
  },
  {
    framework: 'vue',
    module: '@stencil/vue-output-target/runtime',
    calls: 'defineContainer',
    types: [
      {
        from: '@stencil/vue-output-target/dist/runtime.d.ts',
        to: 'runtime.d.ts',
        replace: [
          ["'./types'", "'./runtime-types.js'"],
          ["export { defineStencilSSRComponent } from './ssr';\n", ''],
        ],
      },
      // The type of a link of the router of Vue is any object here, so the types do not need the router.
      {
        from: '@stencil/vue-output-target/dist/types.d.ts',
        to: 'runtime-types.d.ts',
        replace: [
          ["import type { RouteLocationAsPathGeneric, RouteLocationAsRelativeGeneric } from 'vue-router';\n", ''],
          ['RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric', 'object'],
        ],
      },
    ],
  },
];

/** The text with every replacement made. Stops when one finds nothing, which means that the package changed. */
export function replaceAll(text: string, replacements: TypesFile['replace'], file: string): string {
  return replacements.reduce((current, [from, to]) => {
    if (!current.includes(from)) {
      throw new Error(`${file} does not contain ${from}`);
    }
    return current.replaceAll(from, to);
  }, text);
}

/** Writes the runtime of each framework into its folder in `output`. `packages` is the node_modules folder with the packages. */
export async function writeRuntimes(packages: string, output: string): Promise<void> {
  for (const { framework, module, calls, types } of RUNTIMES) {
    const folder = path.join(output, framework);
    await build({
      stdin: { contents: `export { ${calls} } from '${module}';`, resolveDir: path.dirname(packages) },
      bundle: true,
      format: 'esm',
      platform: 'neutral',
      external: [framework],
      outfile: path.join(folder, 'runtime.js'),
      logLevel: 'warning',
    });
    for (const { from, to, replace } of types) {
      fs.writeFileSync(path.join(folder, to), replaceAll(fs.readFileSync(path.join(packages, from), 'utf8'), replace, from));
    }
  }
}
