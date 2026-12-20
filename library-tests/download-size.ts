// Measures what a page downloads for each component of a build: the component's own file and every file it imports, each counted once, compressed with gzip.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { z } from 'zod';

export const downloadSizesSchema = z.strictObject({
  total: z.number().int().nonnegative(),
  components: z.record(z.string(), z.number().int().nonnegative()),
});
export type DownloadSizes = z.infer<typeof downloadSizesSchema>;

const IMPORT = /from\s*["']\.\/([^"']+\.js)["']/g;
const kb = (bytes: number): number => Math.ceil(bytes / 1024);

// The files that one file imports by name from its own folder.
const importsOf = (folder: string, file: string): string[] =>
  [...fs.readFileSync(path.join(folder, file), 'utf8').matchAll(IMPORT)].flatMap((match) => (match[1] ? [match[1]] : []));

// The file and every file it reaches through its imports, each once. A loop with a stack, as imports can form a cycle.
function reached(folder: string, file: string): string[] {
  const seen = new Set([file]);
  const stack = [file];
  for (let next = stack.pop(); next !== undefined; next = stack.pop()) {
    for (const found of importsOf(folder, next).filter((name) => !seen.has(name))) {
      seen.add(found);
      stack.push(found);
    }
  }
  return [...seen];
}

/** The sizes in KB, rounded up, of each component (a file named `<prefix>-<name>.js`) and of every script of the folder together. */
export function measureDownloads(folder: string, prefix = 'cf'): DownloadSizes {
  const sizes = new Map<string, number>();
  const gzipped = (file: string): number =>
    sizes.get(file) ?? sizes.set(file, zlib.gzipSync(fs.readFileSync(path.join(folder, file))).length).get(file) ?? 0;
  const scripts = fs
    .readdirSync(folder)
    .filter((file) => file.endsWith('.js'))
    .toSorted();
  const entries = scripts.filter((file) => file.startsWith(`${prefix}-`));
  const components = Object.fromEntries(
    entries.map((file) => [file.slice(0, -3), kb(reached(folder, file).reduce((sum, name) => sum + gzipped(name), 0))]),
  );
  return { total: kb(scripts.reduce((sum, file) => sum + gzipped(file), 0)), components };
}
