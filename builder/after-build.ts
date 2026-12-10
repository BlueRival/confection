// The step after the Stencil build: it adds to the built library the module that registers every component in one call. Usage: node builder/after-build.ts.
import fs from 'node:fs';
import path from 'node:path';
import { DEFINE_ALL_TYPES, defineAllModule, defineNames } from './builders/register/define-all.ts';

const OUTPUT = path.resolve(import.meta.dirname, '..', 'dist', 'components');

const names = defineNames(fs.readFileSync(path.join(OUTPUT, 'index.d.ts'), 'utf8'));
if (names.length === 0) throw new Error(`The built library in ${OUTPUT} exports no component`);
fs.writeFileSync(path.join(OUTPUT, 'define-all.js'), defineAllModule(names));
fs.writeFileSync(path.join(OUTPUT, 'define-all.d.ts'), DEFINE_ALL_TYPES);
