// The step after the Stencil build: it adds to the built library the module that registers every component in one call. Usage: node builder/after-build.ts.
import fs from 'node:fs';
import path from 'node:path';
import { DEFINE_ALL_TYPES, defineAllModule, defineNames } from './builders/register/define-all.ts';

const OUTPUT = path.resolve(import.meta.dirname, '..', 'dist', 'components');

const names = defineNames(fs.readFileSync(path.join(OUTPUT, 'index.d.ts'), 'utf8'));
if (names.length === 0) throw new Error(`The built library in ${OUTPUT} exports no component`);
fs.writeFileSync(path.join(OUTPUT, 'define-all.js'), defineAllModule(names));
fs.writeFileSync(path.join(OUTPUT, 'define-all.d.ts'), DEFINE_ALL_TYPES);

// The wrappers of the frameworks read the types of the settings of every tag from the entry of the library.
const TAG_TYPES = "export type { Components, JSX } from '../types/components';\n";
const entry = path.join(OUTPUT, 'index.d.ts');
const entryText = fs.readFileSync(entry, 'utf8');
if (!entryText.includes(TAG_TYPES)) fs.writeFileSync(entry, entryText + TAG_TYPES);

// The Angular wrappers are delivered as source: an Angular workspace compiles them with its own compiler, in a library of its own.
const ANGULAR_SOURCE = path.resolve(import.meta.dirname, '..', '.build', 'wrappers', 'angular');
const ANGULAR_OUTPUT = path.resolve(import.meta.dirname, '..', 'dist', 'angular');
if (fs.existsSync(ANGULAR_SOURCE)) fs.cpSync(ANGULAR_SOURCE, ANGULAR_OUTPUT, { recursive: true });
