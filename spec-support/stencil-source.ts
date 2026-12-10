// What lets a spec file import a component from its source: each .tsx file of the library is compiled alone by the Stencil compiler into a module that
// defines its custom element, and each stylesheet a component names becomes the text of that stylesheet. What a component imports from the generated
// folder comes from the generated folder of the spec files.
import fs from 'node:fs';
import path from 'node:path';
import { transpile } from '@stencil/core/compiler';
import type { Plugin } from 'vite';
import { ROOT, SOURCE, SOURCE_GENERATED, inSpecRoot } from './spec-root.ts';

// The mark that the Stencil compiler puts on the import of a stylesheet of a component.
const COMPONENT_SHEET = /\.css\?tag=/;
const SHEET_MODULE = '\0component-sheet:';
// The name does not end as a stylesheet does: Vitest gives every module with such a name no content.
const SHEET_END = '.text';

const messages = (diagnostics: readonly { readonly level: string; readonly messageText: string }[]): string[] =>
  diagnostics.filter((one) => one.level === 'error').map((one) => one.messageText);

// A module of the generated folder: the file as named, or the TypeScript file of that name.
const generatedModule = (file: string): string => (fs.existsSync(file) ? file : `${file}.ts`);

/** The Vite plugin that compiles the source of the library for the spec files. */
export function stencilSource(): Plugin {
  return {
    name: 'stencil-source',
    enforce: 'pre',
    resolveId(source, importer) {
      if (importer === undefined || !source.startsWith('.')) return null;
      const query = source.indexOf('?');
      const file = path.resolve(path.dirname(importer), query === -1 ? source : source.slice(0, query));
      if (COMPONENT_SHEET.test(source)) return `${SHEET_MODULE}${inSpecRoot(file)}${SHEET_END}`;
      return file.startsWith(SOURCE_GENERATED + path.sep) ? generatedModule(inSpecRoot(file)) : null;
    },
    load(id) {
      if (!id.startsWith(SHEET_MODULE)) return null;
      return `export default () => ${JSON.stringify(fs.readFileSync(id.slice(SHEET_MODULE.length, -SHEET_END.length), 'utf8'))};`;
    },
    async transform(code, id) {
      if (!id.startsWith(SOURCE + path.sep) || !id.endsWith('.tsx')) return null;
      const made = await transpile(code, { file: id, currentDirectory: ROOT, componentExport: 'customelement', sourceMap: 'inline', target: 'es2022' });
      const errors = messages(made.diagnostics);
      if (errors.length > 0) throw new Error(`${id}: ${errors.join('; ')}`);
      return { code: made.code, map: null };
    },
  };
}
