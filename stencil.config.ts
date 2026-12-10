// The build of the library: one module that defines every component, its type declarations, the docs data that the framework wrappers are
// generated from, and the token stylesheet. The tokens are custom properties on the document root, which every shadow root inherits, so they are one
// stylesheet that the page loads once and not a style of each component. builder/build.ts writes src/generated before this build runs.
import type { Config } from '@stencil/core';

export const config: Config = {
  namespace: 'library',
  srcDir: 'src',
  outputTargets: [
    { type: 'dist-custom-elements', customElementsExportBehavior: 'single-export-module', externalRuntime: false, generateTypeDeclarations: true,
      copy: [{ src: 'generated/tokens.css', dest: 'dist/components/tokens.css' }, { src: 'generated/custom-media.css', dest: 'dist/components/custom-media.css' }] },
    { type: 'docs-json', file: 'dist/docs.json' },
  ],
  extras: { additionalTagTransformers: true },
};
