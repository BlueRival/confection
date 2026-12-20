// Writes the documentation site: its pages, its script and styles, and the files of the built library that the pages load. The site is a folder of
// files with no addresses of a host in them, so it works at any address.
import fs from 'node:fs/promises';
import path from 'node:path';
import { build } from 'esbuild';
import { DESCRIPTION_FILE, libraryDescriptionSchema } from '../boundaries/library-description.ts';
import { removeWholeAsync } from '../pipeline/remove-tree.ts';
import { framed, LIBRARY } from './frame.ts';
import { site } from './site.ts';

export interface SiteFolders {
  /** The folder of the built library. */
  readonly dist: string;
  readonly readme: string;
  /** The folder the site is written to. What it held before is removed. */
  readonly out: string;
}

const BROWSER = path.join(import.meta.dirname, 'browser');
// The parts of the built library that a page loads: code, styles and fonts, without the maps and the types.
const FOLDERS = ['components', 'fonts'];
const LOADED = new Set(['.js', '.css', '.woff2']);

async function copyLibrary(dist: string, out: string): Promise<void> {
  for (const folder of FOLDERS) {
    await fs.cp(path.join(dist, folder), path.join(out, LIBRARY, folder), {
      recursive: true,
      filter: async (from) => (await fs.stat(from)).isDirectory() || LOADED.has(path.extname(from)),
    });
  }
}

/** Writes the site and gives the number of its pages. */
export async function writeSite({ dist, readme, out }: SiteFolders): Promise<number> {
  const library = libraryDescriptionSchema.parse(JSON.parse(await fs.readFile(path.join(dist, DESCRIPTION_FILE), 'utf8')));
  const { pages, menu } = site(library, await fs.readFile(readme, 'utf8'));
  await fs.mkdir(out, { recursive: true });
  await removeWholeAsync(out);
  await fs.mkdir(out, { recursive: true });
  await Promise.all([
    ...pages.map((page) => fs.writeFile(path.join(out, page.file), framed(page))),
    fs.writeFile(path.join(out, 'menu.json'), JSON.stringify(menu)),
    fs.copyFile(path.join(BROWSER, 'docs.css'), path.join(out, 'docs.css')),
    build({
      entryPoints: [path.join(BROWSER, 'docs.ts')],
      outfile: path.join(out, 'docs.js'),
      bundle: true,
      format: 'esm',
      minify: true,
      target: 'es2024',
      logLevel: 'warning',
    }),
    copyLibrary(dist, out),
  ]);
  return pages.length;
}
