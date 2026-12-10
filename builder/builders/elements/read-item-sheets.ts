// The edge of the elements stylesheet: it reads the base stylesheet and the stylesheet of every item from the source of the library.
import fs from 'node:fs';
import path from 'node:path';
import { listFiles } from '../../pipeline/sorted-files.ts';
import { isItemStylesheet } from './elements-sheet.ts';

/**
 * The base stylesheet and the item stylesheets under `componentsDir`, the items in the order of their paths, so the output is the same on every run.
 * `isLeftOut` is true for a file of an item that the config is built without.
 */
export function readItemSheets(componentsDir: string, isLeftOut: (file: string) => boolean): { readonly base: string; readonly items: readonly string[] } {
  const baseDir = path.join(componentsDir, 'base');
  const items = listFiles(componentsDir, (file) => isItemStylesheet(file, baseDir) && !isLeftOut(file)).map((file) => fs.readFileSync(file, 'utf8'));
  return { base: fs.readFileSync(path.join(baseDir, 'base.css'), 'utf8'), items };
}
