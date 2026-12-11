// The compile of the source for the spec files: every component as a module that defines its own tag, not minified, with no type check, from the
// copy of the source in the root of the spec files. The modules import the Stencil runtime by name, so the spec files and the components share one
// runtime and one queue of renders. The compile also writes the docs data: what each component declares, its settings, parts, slots and events.
// spec-support/global-setup.ts runs this compile.
import type { Config } from '@stencil/core';

export const config: Config = {
  namespace: 'library',
  srcDir: '.spec/src',
  tsconfig: '.spec/tsconfig.json',
  cacheDir: '.spec/.stencil',
  validateTypes: false,
  minifyJs: false,
  minifyCss: false,
  sourceMap: false,
  buildEs5: false,
  outputTargets: [
    { type: 'docs-json', file: '.spec/docs.json' },
    { type: 'dist-custom-elements', dir: '.spec/compiled', customElementsExportBehavior: 'auto-define-custom-elements', externalRuntime: true, generateTypeDeclarations: false },
  ],
  extras: { additionalTagTransformers: true },
};
