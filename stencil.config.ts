// The build of the library: one module that defines every component, its type declarations, the docs data that the framework wrappers are
// generated from, and the token stylesheet. The tokens are custom properties on the document root, which every shadow root inherits, so they are one
// stylesheet that the page loads once and not a style of each component. builder/build.ts writes src/generated before this build runs.
import type { Config } from '@stencil/core';
import fs from 'node:fs';
import { transform } from 'esbuild';
import { angularOutputTarget } from '@stencil/angular-output-target';
import { reactOutputTarget } from '@stencil/react-output-target';
import { vueOutputTarget } from '@stencil/vue-output-target';
import { keepEarlyValues } from './builder/builders/register/early-values';

// The name consumers import the library by, which is the name of the package that is built, and where the source of the wrappers of each framework is
// written before it is compiled.
function packageName(): string {
  const name: unknown = Reflect.get(Object(JSON.parse(fs.readFileSync('package.json', 'utf8'))), 'name');
  if (typeof name !== 'string') {
    throw new Error('package.json does not name the package');
  }
  return name;
}
const PACKAGE = packageName();
const WRAPPERS = '.build/wrappers';

// The builder names the source to compile when the config has a prefix other than the one the source is written with: a renamed copy and its
// tsconfig. Without that file the source itself is compiled.
const SOURCE_CHOICE = '.build/source.json';
const textOrNothing = (file: string): string | undefined => (fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : undefined);
function chosenSource(): { srcDir: string; tsconfig?: string } {
  const text = textOrNothing(SOURCE_CHOICE);
  if (text === undefined) {
    return { srcDir: 'src' };
  }
  const choice: unknown = JSON.parse(text);
  const srcDir: unknown = Reflect.get(Object(choice), 'srcDir');
  const tsconfig: unknown = Reflect.get(Object(choice), 'tsconfig');
  if (typeof srcDir !== 'string' || typeof tsconfig !== 'string') {
    throw new Error(`${SOURCE_CHOICE} does not name a source folder and a tsconfig`);
  }
  return { srcDir, tsconfig };
}

// Whether the config asks for source maps, as the builder tells every compiler. Stencil writes none by itself outside its development mode.
function wantsSourceMaps(): boolean {
  const written: unknown = JSON.parse(fs.readFileSync('.build/source-maps.tsconfig.json', 'utf8'));
  return Reflect.get(Object(Reflect.get(Object(written), 'compilerOptions')), 'sourceMap') === true;
}

// Whether the config asks for minified scripts, as the builder tells it. The stylesheets are minified always, for the reason below.
const wantsMinified = (): boolean => Reflect.get(Object(JSON.parse(fs.readFileSync('.build/minify.json', 'utf8'))), 'minify') === true;

// Stencil's own CSS parser fails without a word on an @media rule nested in an @layer, and then leaves the whole stylesheet as written. esbuild
// minifies each stylesheet before Stencil reads it.
// The id of a stylesheet that a component imports carries the component in a query, as in button.css?tag=cf-button.
const isStylesheet = (id: string): boolean => (id.split('?')[0] ?? '').endsWith('.css');
const minifyCss = {
  name: 'minify-css',
  transform: async (sourceText: string, id: string) => {
    if (!isStylesheet(id)) {
      return null;
    }
    const { code, map } = await transform(sourceText, { loader: 'css', minify: true, sourcemap: 'external', sourcefile: id });
    return { code, map, id };
  },
};

// The part of Stencil that is in the built library.
const RUNTIME = /@stencil\/core\/internal\/client\/index\.js$/;
const earlyValues = {
  name: 'early-values',
  transform: (sourceText: string, id: string) => (RUNTIME.test(id) ? { code: keepEarlyValues(sourceText), map: null } : null),
};

export const config: Config = {
  namespace: 'library',
  ...chosenSource(),
  sourceMap: wantsSourceMaps(),
  minifyJs: wantsMinified(),
  outputTargets: [
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'single-export-module',
      externalRuntime: false,
      generateTypeDeclarations: true,
      copy: [
        { src: 'generated/tokens.css', dest: 'dist/components/tokens.css' },
        { src: 'generated/custom-media.css', dest: 'dist/components/custom-media.css' },
        { src: 'generated/elements.css', dest: 'dist/components/elements.css' },
        { src: 'generated/icons.css', dest: 'dist/components/icons.css' },
      ],
    },
    { type: 'docs-json', file: 'dist/docs.json' },
    reactOutputTarget({ outDir: `${WRAPPERS}/react`, stencilPackageName: PACKAGE }),
    vueOutputTarget({
      componentCorePackage: PACKAGE,
      proxiesFile: `${WRAPPERS}/vue/components.ts`,
      includeImportCustomElements: true,
      customElementsDir: 'dist/components',
    }),
    angularOutputTarget({
      componentCorePackage: PACKAGE,
      directivesProxyFile: `${WRAPPERS}/angular/components.ts`,
      outputType: 'standalone',
      customElementsDir: 'dist/components',
    }),
  ],
  plugins: [minifyCss, earlyValues],
  extras: { additionalTagTransformers: true },
};
