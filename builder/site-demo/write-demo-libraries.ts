// Writes the demo library of each brand of the website: the library of the brand, built by the command a user runs, opened in Storybook as the README
// says, and built into the folder public/library of the page of the brand. The page is site/pages/<brand>-demo-library.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { parseConfig } from '../config/parse-config.ts';
import { removeInside } from '../pipeline/remove-tree.ts';
import { sourceOf } from './source-of-demos.ts';
import type { BuildLibrary } from './write-demos.ts';

/** Builds the Storybook of the application in a folder into the folder `out`. */
export type BuildBrowser = (application: string, out: string) => Promise<void>;

/** The folders of one run. */
export interface DemoFolders {
  /** The repository. */
  readonly root: string;
  /** The brand files, <brand>.json. */
  readonly brands: string;
  /** The pages of the website, with one folder <brand>-demo-library for each brand. */
  readonly pages: string;
  /** Where the applications are made. */
  readonly work: string;
}

/** The file beside a demo that says what it was made from. */
export const MADE_FROM = 'made-from.json';

/** The licenses of the library and of its fonts, which go where the fonts go. */
const LICENSES = ['LICENSE', 'THIRD-PARTY-LICENSES.txt'];

/** The build of a Storybook by its command in a script file, run with the Node.js that runs this one. */
export function commandBrowser(command: string): BuildBrowser {
  return async (application, out) => {
    await promisify(execFile)(process.execPath, [command, 'build', '--output-dir', out, '--quiet'], {
      cwd: application,
      maxBuffer: 64 * 1024 * 1024,
    });
  };
}

// Makes the application of a brand: its library, installed as npm installs a folder, and the set-up of its Storybook.
async function makeApplication(application: string, brandFile: string, build: BuildLibrary): Promise<void> {
  const { name } = parseConfig(JSON.parse(fs.readFileSync(brandFile, 'utf8')));
  removeInside(path.dirname(application), application);
  fs.mkdirSync(path.join(application, 'node_modules'), { recursive: true });
  await build(brandFile, path.join(application, 'design-system'));
  fs.symlinkSync(path.join('..', 'design-system'), path.join(application, 'node_modules', 'design-system'), 'dir');
  fs.writeFileSync(path.join(application, 'package.json'), '{ "name": "demo", "private": true, "type": "module" }\n');
  fs.cpSync(path.join(import.meta.dirname, 'browser'), path.join(application, '.storybook'), { recursive: true });
  fs.writeFileSync(path.join(application, '.storybook', 'brand.js'), `export const BRAND = ${JSON.stringify(`${name} component library`)};\n`);
}

/** Writes the demo library of every brand, all at once, and returns one line for each. */
export async function writeDemoLibraries({ root, brands, pages, work }: DemoFolders, build: BuildLibrary, browse: BuildBrowser): Promise<string[]> {
  fs.mkdirSync(work, { recursive: true });
  const names = fs.readdirSync(brands).filter((file) => file.endsWith('.json'));
  return Promise.all(
    names.map(async (file) => {
      const brand = path.basename(file, '.json');
      const brandFile = path.join(brands, file);
      const application = path.join(work, brand);
      await makeApplication(application, brandFile, build);
      const built = path.join(application, 'browser');
      await browse(application, built);
      const page = path.join(pages, `${brand}-demo-library`, 'public');
      fs.mkdirSync(page, { recursive: true });
      removeInside(page, path.join(page, 'library'));
      fs.cpSync(built, path.join(page, 'library'), { recursive: true });
      for (const name of LICENSES) {
        fs.copyFileSync(path.join(application, 'design-system', name), path.join(page, 'library', name));
      }
      fs.writeFileSync(path.join(page, 'library', MADE_FROM), `${JSON.stringify({ source: sourceOf(root, brandFile) }, null, 2)}\n`);
      return `Wrote the demo library of ${brand}.`;
    }),
  );
}
