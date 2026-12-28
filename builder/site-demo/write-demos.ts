// Writes the demo of each brand of the website's page: the library of the brand, built by the command a user runs, cut down to the files that the demo
// page of the brand and the sample app need. Each brand has its file in public/brands/<brand>.json, its page in public/demo/<brand>.html, and gets its
// folder public/demo/<brand>/. The scripts of public/demo/ and those of the sample app in public/app/ are the same ones for every brand.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { parseConfig } from '../config/parse-config.ts';
import { removeInside, removeWhole } from '../pipeline/remove-tree.ts';
import { LICENSE_FILES } from '../pipeline/compiled-folder.ts';
import { elementsMadeBy, elementsOf, filesNeeded } from './demo-files.ts';

/** What a demo has of the library besides its scripts. */
const BESIDE = ['styles.css', 'fonts', ...LICENSE_FILES];

/** Builds the library of a brand file into the folder `out`, as the command `confection build <brand file> --out <out>` does. */
export type BuildLibrary = (brandFile: string, out: string) => Promise<void>;

/** The build of a library by the command in a script file, run with the Node.js that runs this one. */
export function commandBuild(command: string): BuildLibrary {
  return async (brandFile, out) => {
    await promisify(execFile)(process.execPath, [command, 'build', brandFile, '--out', out], { cwd: path.dirname(out) });
  };
}

/** The code of a demo that every brand shares, all the scripts of its folder in one text. */
function sharedCode(demo: string): string {
  const scripts = fs.readdirSync(demo).filter((name) => name.endsWith('.js'));
  return scripts.map((name) => fs.readFileSync(path.join(demo, name), 'utf8')).join('\n');
}

/** Copies what the demo page of a brand and the sample app need from its built library (the folder the command wrote) into a new folder of the brand,
 * and returns how many scripts that is. */
export function writeDemo(publicFolder: string, brandFile: string, library: string): number {
  const brand = path.basename(brandFile, '.json');
  const { prefix } = parseConfig(JSON.parse(fs.readFileSync(brandFile, 'utf8')));
  const components = path.join(library, 'html');
  const demoFolder = path.join(publicFolder, 'demo');
  const page = fs.readFileSync(path.join(demoFolder, `${brand}.html`), 'utf8');
  const elements = [...elementsOf(`${page}${sharedCode(demoFolder)}`, prefix), ...elementsMadeBy(sharedCode(path.join(publicFolder, 'app')), prefix)];
  const scripts = filesNeeded(elements, (name) => fs.readFileSync(path.join(components, name), 'utf8'));
  const target = path.join(demoFolder, brand);
  removeInside(demoFolder, target);
  fs.mkdirSync(path.join(target, 'html'), { recursive: true });
  for (const name of scripts) {
    fs.copyFileSync(path.join(components, name), path.join(target, 'html', name));
  }
  for (const name of BESIDE) {
    fs.cpSync(path.join(library, name), path.join(target, name), { recursive: true });
  }
  return scripts.length;
}

/** Builds and writes the demo of every brand of the folder public, all at once, and returns one line for each brand that says what was written. The
 * libraries are built in a temporary folder, which is removed at the end. */
export async function writeDemos(publicFolder: string, build: BuildLibrary): Promise<string[]> {
  const brands = fs
    .readdirSync(path.join(publicFolder, 'brands'))
    .filter((name) => name.endsWith('.json'))
    .map((name) => path.basename(name, '.json'));
  const work = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'site-demo-')));
  try {
    return await Promise.all(
      brands.map(async (brand) => {
        const brandFile = path.join(publicFolder, 'brands', `${brand}.json`);
        const library = path.join(work, brand);
        await build(brandFile, library);
        return `Wrote the demo of ${brand}: ${writeDemo(publicFolder, brandFile, library)} scripts.`;
      }),
    );
  } finally {
    removeWhole(work);
  }
}
