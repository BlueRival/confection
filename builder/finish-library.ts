// The step after the Stencil build: it adds to the built library the module that registers every component in one call, the types the wrappers of the
// frameworks need, the email module, the fonts, the token values, and the description of the library. Every file it reads and writes is under the root given.
import fs from 'node:fs';
import { build } from 'esbuild';
import path from 'node:path';
import { z } from 'zod';
import { DESCRIPTION_FILE, SOURCE_ITEMS_FILE, sourceItemsSchema } from './boundaries/library-description.ts';
import { SOLID_1_FOLDER, SOLID_FOLDER, SOLID_RUNTIME, solid1Files, solidFiles } from './builders/solid/components.ts';
import { stencilDocsSchema } from './boundaries/stencil-docs.ts';
import { ASTRO_FOLDER, ASTRO_RUNTIME, astroFiles } from './builders/astro/components.ts';
import { EMBER_FOLDER, EMBER_RUNTIME, emberFiles } from './builders/ember/components.ts';
import { namedOutputs } from './builders/angular/outputs.ts';
import { describeLibrary } from './builders/describe/describe-library.ts';
import { declarationsIn } from './builders/describe/nested-types.ts';
import type { Declarations } from './builders/describe/nested-types.ts';
import { htmlElementTypes } from './builders/react/element-types.ts';
import { elementInterface, globalElementInterfaces } from './builders/register/element-interface.ts';
import { defineNames, LOADER, loaderModule, LOADER_TYPES } from './builders/register/load-confection.ts';
import { FONTS_FOLDER, FONTS_SHEET } from './builders/fonts/font-files.ts';
import { ICON_SHEET } from './builders/icons/icon-sheet.ts';
import { BROWSER_FOLDER } from './builders/storybook/browser-files.ts';
import { LIBRARY_SHEET, librarySheet } from './builders/styles/library-sheet.ts';
import { writeBrowser } from './write-browser.ts';
import { COMPILED_FOLDER, LICENSES_FILE, RUNTIMES_FOLDER } from './pipeline/compiled-folder.ts';
import { listFiles } from './pipeline/sorted-files.ts';

// The wrappers of the frameworks read the types of the settings of every tag from the entry of the library.
const TAG_TYPES = "export type * from '../types/components';\n";

/** The folder of the components, which work in a page of plain HTML. */
const COMPONENTS_FOLDER = 'html';
/** The stylesheet that the build tools of an application read, for the widths of its own media rules. */
const CUSTOM_MEDIA = 'custom-media.css';

/** What tells which source the Stencil build compiled, when it was not the source itself. */
const sourceChoiceSchema = z.object({ srcDir: z.string() });
/** What tells every compiler whether to write source maps. */
const sourceMapsSchema = z.object({ compilerOptions: z.object({ sourceMap: z.boolean().default(false) }) });

const packageSchema = z.object({ name: z.string() });

/** What tells whether to minify the scripts. */
const minifySchema = z.object({ minify: z.boolean() });

const read = (...at: readonly string[]): string => fs.readFileSync(path.join(...at), 'utf8');

// A file with its text changed by `change`.
function rewrite(file: string, change: (text: string) => string): void {
  fs.writeFileSync(file, change(fs.readFileSync(file, 'utf8')));
}

// The wrappers of a framework with the runtime of the library itself in the place of the package that has it.
const RUNTIME_PACKAGE = /'@stencil\/(?:react|vue)-output-target\/runtime'/g;
const ownRuntime = (source: string): string => source.replace(RUNTIME_PACKAGE, "'./runtime.js'");

// The module that registers every component, and the entry of the library with the types of the tags.
function writeRegister(output: string): void {
  const entry = path.join(output, 'index.d.ts');
  const names = defineNames(fs.readFileSync(entry, 'utf8'));
  if (names.length === 0) {
    throw new Error(`The built library in ${output} exports no component`);
  }
  fs.writeFileSync(path.join(output, `${LOADER}.js`), loaderModule(names));
  fs.writeFileSync(path.join(output, `${LOADER}.d.ts`), LOADER_TYPES);
  rewrite(entry, (text) => (text.includes(TAG_TYPES) ? text : text + TAG_TYPES));
}

// The types of the tags and the wrappers, before the compilers of the frameworks read them.
function writeTypes(root: string, output: string): void {
  // The Angular wrappers: every output is named after its event.
  rewrite(path.join(root, '.build', 'wrappers', 'angular', 'components.ts'), namedOutputs);
  // The types file of each tag: the settings of the tag come before the HTML properties of the same name.
  for (const file of fs.readdirSync(output).filter((name) => /^[a-z]+-.*\.d\.ts$/.test(name))) {
    rewrite(path.join(output, file), elementInterface);
  }
  rewrite(path.join(output, '..', 'types', 'components.d.ts'), globalElementInterfaces);
  // The React wrappers: the element of every tag is typed as an HTML element.
  rewrite(path.join(root, '.build', 'wrappers', 'react', 'components.ts'), htmlElementTypes);
}

// The runtimes of the React and Vue wrappers, beside the source of the wrappers for the compiler and beside the compiled wrappers for applications.
function writeRuntimes(root: string): void {
  const runtimes = path.join(COMPILED_FOLDER, RUNTIMES_FOLDER);
  for (const framework of fs.readdirSync(runtimes)) {
    const wrappers = path.join(root, '.build', 'wrappers', framework);
    for (const to of [wrappers, path.join(root, 'dist', framework)]) {
      fs.cpSync(path.join(runtimes, framework), to, { recursive: true });
    }
    rewrite(path.join(wrappers, 'components.ts'), ownRuntime);
  }
}

// Bundles a folder of the source into one module of the library that needs no browser.
async function bundle(root: string, folder: string, outfile: string): Promise<void> {
  const choice = path.join(root, '.build', 'source.json');
  const source = fs.existsSync(choice) ? sourceChoiceSchema.parse(JSON.parse(fs.readFileSync(choice, 'utf8'))).srcDir : 'src';
  const { sourceMap } = sourceMapsSchema.parse(
    JSON.parse(fs.readFileSync(path.join(root, '.build', 'source-maps.tsconfig.json'), 'utf8')),
  ).compilerOptions;
  const { minify } = minifySchema.parse(JSON.parse(fs.readFileSync(path.join(root, '.build', 'minify.json'), 'utf8')));
  await build({
    entryPoints: [path.join(root, source, folder, 'index.ts')],
    bundle: true,
    minify,
    sourcemap: sourceMap,
    format: 'esm',
    platform: 'neutral',
    outfile,
    tsconfigRaw: {},
    logLevel: 'warning',
  });
}

// The email module of the package, with its types.
async function writeEmail(root: string): Promise<void> {
  const email = path.join(root, 'dist', 'email');
  await bundle(root, 'email', path.join(email, 'index.js'));
  fs.copyFileSync(path.join(root, '.build', 'email', 'index.d.ts'), path.join(email, 'index.d.ts'));
}

function writeEntry(folder: string, files: ReadonlyMap<string, string>): void {
  for (const [file, content] of files) {
    fs.mkdirSync(path.dirname(path.join(folder, file)), { recursive: true });
    fs.writeFileSync(path.join(folder, file), content);
  }
}

// The entries that this builder writes itself, for Astro, Ember and SolidJS: a component for each tag, and what they run.
async function writeOwnEntries(root: string): Promise<void> {
  const { components } = stencilDocsSchema.parse(JSON.parse(read(root, 'dist', 'docs.json')));
  const { name } = packageSchema.parse(JSON.parse(read(root, 'package.json')));
  const entries = [
    { folder: ASTRO_FOLDER, runtime: ASTRO_RUNTIME, files: astroFiles(components) },
    { folder: EMBER_FOLDER, runtime: EMBER_RUNTIME, files: emberFiles(components, name) },
    { folder: SOLID_FOLDER, runtime: SOLID_RUNTIME, files: solidFiles(components) },
  ];
  await Promise.all(entries.map(async ({ folder, runtime }) => await bundle(root, folder, path.join(root, 'dist', folder, runtime))));
  entries.forEach(({ folder, files }) => writeEntry(path.join(root, 'dist', folder), files));
  // The entry for SolidJS 1 runs the file of the entry for SolidJS 2, so nothing is bundled for it.
  writeEntry(path.join(root, 'dist', SOLID_1_FOLDER), solid1Files(components));
}

const TYPES_END = '.d.ts';

// The exported types of the types files of the library, by the place of each file.
function readDeclarations(folder: string): Declarations {
  return new Map(
    listFiles(folder, (file) => file.endsWith(TYPES_END)).map((file) => [
      path.relative(folder, file).slice(0, -TYPES_END.length),
      declarationsIn(fs.readFileSync(file, 'utf8')),
    ]),
  );
}

// The description of the library: the items that the step before the build wrote, with the components that the Stencil build lists. The browser of the library
// is made from it.
function writeDescription(root: string): void {
  const items = sourceItemsSchema.parse(JSON.parse(fs.readFileSync(path.join(root, '.build', SOURCE_ITEMS_FILE), 'utf8')));
  const docs = stencilDocsSchema.parse(JSON.parse(fs.readFileSync(path.join(root, 'dist', 'docs.json'), 'utf8')));
  const description = describeLibrary(items, docs, readDeclarations(path.join(root, 'dist', 'types')));
  fs.writeFileSync(path.join(root, 'dist', DESCRIPTION_FILE), `${JSON.stringify(description, null, 2)}\n`);
  writeBrowser(description, read(root, '.build', FONTS_SHEET), path.join(root, 'dist', BROWSER_FOLDER));
}

// What an application loads for the look of the library: the one stylesheet with the font files beside it, and the media rules for its build tools.
function writeStyles(root: string): void {
  const [work, generated, dist] = [path.join(root, '.build'), path.join(root, 'src', 'generated'), path.join(root, 'dist')];
  const sheet = librarySheet({ fonts: read(work, FONTS_SHEET), elements: read(generated, 'elements.css'), icons: read(generated, ICON_SHEET) });
  fs.writeFileSync(path.join(dist, LIBRARY_SHEET), sheet);
  fs.copyFileSync(path.join(generated, CUSTOM_MEDIA), path.join(dist, CUSTOM_MEDIA));
  fs.cpSync(path.join(work, FONTS_FOLDER), path.join(dist, FONTS_FOLDER), { recursive: true });
}

/** Finishes the library that the Stencil build wrote under the root. */
export async function finishLibrary(root: string): Promise<void> {
  const output = path.join(root, 'dist', COMPONENTS_FOLDER);
  writeRegister(output);
  writeTypes(root, output);
  writeRuntimes(root);
  fs.copyFileSync(path.join(COMPILED_FOLDER, LICENSES_FILE), path.join(root, 'dist', LICENSES_FILE));
  await writeEmail(root);
  await writeOwnEntries(root);
  writeDescription(root);
  writeStyles(root);
  // The token values of both themes as a module of the package, with its types.
  const generated = path.join(root, 'src', 'generated');
  fs.copyFileSync(path.join(generated, 'tokens.mjs'), path.join(output, 'tokens.js'));
  fs.copyFileSync(path.join(generated, 'tokens.d.mts'), path.join(output, 'tokens.d.ts'));
}
