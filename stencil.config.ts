// The build of the library: one module that defines every component, its type declarations, the docs data that the framework wrappers are
// generated from, and the token stylesheet. The tokens are custom properties on the document root, which every shadow root inherits, so they are one
// stylesheet that the page loads once and not a style of each component. builder/build.ts writes src/generated before this build runs.
import type { Config } from '@stencil/core';
import { transform } from 'esbuild';

// Stencil's own CSS parser fails without a word on an @media rule nested in an @layer, and then leaves the whole stylesheet as written. esbuild
// minifies each stylesheet before Stencil reads it.
// The id of a stylesheet that a component imports carries the component in a query, as in button.css?tag=bx-button.
const isStylesheet = (id: string): boolean => (id.split('?')[0] ?? '').endsWith('.css');
const minifyCss = {
  name: 'minify-css',
  transform: async (sourceText: string, id: string) => (isStylesheet(id) ? { code: (await transform(sourceText, { loader: 'css', minify: true })).code, id } : null),
};

export const config: Config = {
  namespace: 'library',
  srcDir: 'src',
  outputTargets: [
    { type: 'dist-custom-elements', customElementsExportBehavior: 'single-export-module', externalRuntime: false, generateTypeDeclarations: true,
      copy: [{ src: 'generated/tokens.css', dest: 'dist/components/tokens.css' }, { src: 'generated/custom-media.css', dest: 'dist/components/custom-media.css' },
        { src: 'generated/elements.css', dest: 'dist/components/elements.css' }] },
    { type: 'docs-json', file: 'dist/docs.json' },
  ],
  plugins: [minifyCss],
  extras: { additionalTagTransformers: true },
};
