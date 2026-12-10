// The step after the Stencil build: it adds to the built library the module that registers every component in one call. Usage: node builder/after-build.ts.
import fs from 'node:fs';
import { build } from 'esbuild';
import path from 'node:path';
import { z } from 'zod';
import { namedOutputs } from './builders/angular/outputs.ts';
import { htmlElementTypes } from './builders/react/element-types.ts';
import { elementInterface, globalElementInterfaces } from './builders/register/element-interface.ts';
import { DEFINE_ALL_TYPES, defineAllModule, defineNames } from './builders/register/define-all.ts';

const OUTPUT = path.resolve(import.meta.dirname, '..', 'dist', 'components');

const names = defineNames(fs.readFileSync(path.join(OUTPUT, 'index.d.ts'), 'utf8'));
if (names.length === 0) throw new Error(`The built library in ${OUTPUT} exports no component`);
fs.writeFileSync(path.join(OUTPUT, 'define-all.js'), defineAllModule(names));
fs.writeFileSync(path.join(OUTPUT, 'define-all.d.ts'), DEFINE_ALL_TYPES);

// The wrappers of the frameworks read the types of the settings of every tag from the entry of the library.
const TAG_TYPES = "export type * from '../types/components';\n";
const entry = path.join(OUTPUT, 'index.d.ts');
const entryText = fs.readFileSync(entry, 'utf8');
if (!entryText.includes(TAG_TYPES)) fs.writeFileSync(entry, entryText + TAG_TYPES);

// The Angular wrappers, before Angular's compiler reads them: every output is named after its event.
const ANGULAR = path.resolve(import.meta.dirname, '..', '.build', 'wrappers', 'angular', 'components.ts');
fs.writeFileSync(ANGULAR, namedOutputs(fs.readFileSync(ANGULAR, 'utf8')));

// The types file of each tag: the settings of the tag come before the HTML properties of the same name.
for (const file of fs.readdirSync(OUTPUT).filter((name) => /^[a-z]+-.*\.d\.ts$/.test(name))) {
  const text = fs.readFileSync(path.join(OUTPUT, file), 'utf8');
  fs.writeFileSync(path.join(OUTPUT, file), elementInterface(text));
}

const ALL_TYPES = path.resolve(OUTPUT, '..', 'types', 'components.d.ts');
fs.writeFileSync(ALL_TYPES, globalElementInterfaces(fs.readFileSync(ALL_TYPES, 'utf8')));

// The React wrappers, before they are compiled: the element of every tag is typed as an HTML element.
const REACT = path.resolve(import.meta.dirname, '..', '.build', 'wrappers', 'react', 'components.ts');
fs.writeFileSync(REACT, htmlElementTypes(fs.readFileSync(REACT, 'utf8')));

// The email module of the package: one file that needs no browser, with its types.
const ROOT = path.resolve(import.meta.dirname, '..');
const SOURCE_CHOICE = path.join(ROOT, '.build', 'source.json');
const source = fs.existsSync(SOURCE_CHOICE) ? z.object({ srcDir: z.string() }).parse(JSON.parse(fs.readFileSync(SOURCE_CHOICE, 'utf8'))).srcDir : 'src';
const EMAIL = path.join(ROOT, 'dist', 'email');
await build({ entryPoints: [path.join(ROOT, source, 'email', 'index.ts')], bundle: true, minify: true, format: 'esm', platform: 'neutral', outfile: path.join(EMAIL, 'index.js'), tsconfigRaw: {}, logLevel: 'warning' });
fs.copyFileSync(path.join(ROOT, '.build', 'email', 'index.d.ts'), path.join(EMAIL, 'index.d.ts'));

// The fonts of the package: the stylesheet of the font faces and the font files, as the step before the build wrote them.
fs.cpSync(path.join(ROOT, '.build', 'fonts'), path.join(ROOT, 'dist', 'fonts'), { recursive: true });

// The token values of both themes as a module of the package, with its types.
const GENERATED = path.join(ROOT, 'src', 'generated');
fs.copyFileSync(path.join(GENERATED, 'tokens.mjs'), path.join(OUTPUT, 'tokens.js'));
fs.copyFileSync(path.join(GENERATED, 'tokens.d.mts'), path.join(OUTPUT, 'tokens.d.ts'));
