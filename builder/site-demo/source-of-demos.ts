// What the demo libraries of the website are made from, as one number: it changes when a source file of the library or of its browser changes, and a
// test compares it with the number that each demo was built with. Tests are left out, because no demo shows them.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

/** The folders with everything that a visitor of a demo can see. */
const SHOWN = ['src', 'builder/storybook', 'builder/builders/storybook', 'builder/site-demo/browser'];
const WRITTEN = 'src/generated/';
const TEST = /\.(?:spec|test)\.tsx?$/u;

/** The files that a demo shows something of. What a build writes into src and hidden files are not in it. */
export function shownFiles(root: string): string[] {
  const files = SHOWN.flatMap((folder) =>
    fs
      .readdirSync(path.join(root, folder), { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && !entry.name.startsWith('.') && !TEST.test(entry.name))
      .map((entry) => path.relative(root, path.join(entry.parentPath, entry.name)).replaceAll('\\', '/')),
  );
  return files.filter((file) => !file.startsWith(WRITTEN)).toSorted((a, b) => (a < b ? -1 : 1));
}

/** One number for the names and the content of the files, and for the brand file of a demo. */
export function sourceOf(root: string, brandFile: string): string {
  const hash = createHash('sha256').update(fs.readFileSync(brandFile));
  for (const file of shownFiles(root)) {
    hash.update(`\0${file}\0`).update(fs.readFileSync(path.join(root, file)));
  }
  return hash.digest('hex');
}
