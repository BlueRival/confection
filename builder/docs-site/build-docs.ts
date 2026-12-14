// The command that writes the documentation site to the folder .docs, from the built library in dist. Usage: node builder/docs-site/build-docs.ts
import path from 'node:path';
import { writeSite } from './write-site.ts';

const root = path.resolve(import.meta.dirname, '..', '..');
const out = path.join(root, '.docs');
const pages = await writeSite({ dist: path.join(root, 'dist'), readme: path.join(root, 'README.md'), out });
console.log(`Wrote ${pages} pages to ${out}`);
