// What a spec file asks of the stylesheets of its element: do they read only custom properties that exist.
import fs from 'node:fs';
import path from 'node:path';
import { PREFIX, SPEC_GENERATED } from './spec-root.ts';

const DEFINED = new RegExp(`(--${PREFIX}-[a-z0-9-]+)\\s*:`, 'g');
// A custom property that is read with nothing to fall back on.
const READ = new RegExp(`var\\(\\s*(--${PREFIX}-[a-z0-9-]+)\\s*\\)`, 'g');

const sheetsIn = (folder: string): string =>
  fs
    .readdirSync(folder)
    .filter((name) => name.endsWith('.css'))
    .map((name) => fs.readFileSync(path.join(folder, name), 'utf8'))
    .join('\n');

const names = (text: string, pattern: RegExp): string[] => [...text.matchAll(pattern)].map((found) => found[1] ?? '');

/** The custom properties that the stylesheets a build generates define: the tokens, the palette, the icons. */
export const generatedProperties = (): ReadonlySet<string> => new Set(names(sheetsIn(SPEC_GENERATED), DEFINED));

/**
 * The custom properties that the stylesheets in the folder read with no fallback and that nothing defines: not the generated stylesheets, and not the
 * stylesheets of the folder. In order of name, each once.
 */
export function undefinedProperties(folder: string): string[] {
  const own = sheetsIn(folder);
  const defined = new Set([...generatedProperties(), ...names(own, DEFINED)]);
  return [...new Set(names(own, READ))].filter((name) => !defined.has(name)).toSorted();
}
