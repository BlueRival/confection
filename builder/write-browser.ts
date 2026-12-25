// Writes the browser of a library: the modules that Storybook loads, and the stories made from the description of the library.
import fs from 'node:fs';
import path from 'node:path';
import type { LibraryDescription } from './boundaries/library-description.ts';
import { pageStyles, PREVIEW, STORIES_FOLDER, storyFiles } from './builders/storybook/browser-files.ts';
import { BROWSER_MODULES, COMPILED_FOLDER } from './pipeline/compiled-folder.ts';

/** Writes the browser of the library into the folder `to`. */
export function writeBrowser(library: LibraryDescription, to: string): void {
  fs.cpSync(path.join(COMPILED_FOLDER, BROWSER_MODULES), to, { recursive: true });
  fs.writeFileSync(path.join(to, 'preview.js'), PREVIEW);
  fs.writeFileSync(path.join(to, 'page.css'), pageStyles(library.prefix));
  for (const { path: name, text } of storyFiles(library)) {
    const file = path.join(to, STORIES_FOLDER, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
  }
}
