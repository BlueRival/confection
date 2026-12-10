// The build of the library: one module that defines every component, its type declarations, and the docs data that the framework
// wrappers are generated from.
import type { Config } from '@stencil/core';

export const config: Config = {
  namespace: 'library',
  srcDir: 'src',
  outputTargets: [
    { type: 'dist-custom-elements', customElementsExportBehavior: 'single-export-module', externalRuntime: false, generateTypeDeclarations: true },
    { type: 'docs-json', file: 'dist/docs.json' },
  ],
  extras: { additionalTagTransformers: true },
};
