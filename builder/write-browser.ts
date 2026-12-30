// Writes the browser of a library: the modules that Storybook loads, and the stories made from the description of the library.
import fs from 'node:fs';
import path from 'node:path';
import type { LibraryDescription } from './boundaries/library-description.ts';
import { looksModule, MANAGER, menuStyles, tabIcon } from './builders/storybook/menu-look.ts';
import { pageStyles, PREVIEW, STORIES_FOLDER, storyFiles } from './builders/storybook/browser-files.ts';
import { BROWSER_MODULES, COMPILED_FOLDER } from './pipeline/compiled-folder.ts';
import { STOCK_FOLDER } from './pipeline/stock-folder.ts';

/** Writes the browser of the library into the folder `to`. `fonts` is the sheet with the font faces of the library. */
export function writeBrowser(library: LibraryDescription, fonts: string, to: string): void {
  fs.cpSync(path.join(COMPILED_FOLDER, BROWSER_MODULES), to, { recursive: true });
  fs.cpSync(path.join(STOCK_FOLDER, 'sample-maps'), path.join(to, 'sample-maps'), { recursive: true });
  const files = {
    'preview.js': PREVIEW,
    'page.css': pageStyles(library.prefix),
    'looks.js': looksModule(library),
    'manager.js': MANAGER,
    'menu.css': menuStyles(library, fonts),
    'favicon.svg': tabIcon(library),
  };
  for (const [name, text] of Object.entries(files)) {
    fs.writeFileSync(path.join(to, name), text);
  }
  for (const { path: name, text } of storyFiles(library)) {
    const file = path.join(to, STORIES_FOLDER, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
  }
}
