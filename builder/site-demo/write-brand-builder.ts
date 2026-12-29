// Writes what the page of the brand builder loads: the library of a brand file that states nothing, cut down to the elements of the page, with every font
// of the stock, the stock as text, and the script of the builder. The pages builder.html, samples.html and preview.html, with their styles, are written by hand.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build as bundle } from 'esbuild';
import { z } from 'zod';
import { writeFonts } from '../builders/fonts/font-files.ts';
import { slugOf } from '../lib/font-faces.ts';
import { LICENSE_FILES } from '../pipeline/compiled-folder.ts';
import { removeInside, removeWhole } from '../pipeline/remove-tree.ts';
import { stockTextOf } from './brand-builder/stock-text.ts';
import { elementsOf, filesNeeded } from './demo-files.ts';
import type { BuildLibrary } from './write-demos.ts';

export interface BrandBuilderFolders {
  /** The folder public of the page, with builder.html, samples.html and preview.html. */
  readonly page: string;
  /** The folder with the scripts of the page, in TypeScript. */
  readonly scripts: string;
  readonly stock: string;
  readonly codeBlockSheet: string;
}

const BESIDE = ['styles.css', ...LICENSE_FILES];
const PREFIX = 'cf';
const MADE = /\bmake\(\s*'(cf-[a-z-]+)'/gu;

const fontsSchema = z.object({ families: z.record(z.string(), z.object({ system: z.boolean().default(false) })) });

/** The elements of the builder: those of its page, and those that its scripts make. */
function elementsOfBuilder({ page, scripts }: BrandBuilderFolders): readonly string[] {
  const code = fs
    .readdirSync(scripts)
    .filter((name) => name.endsWith('.ts'))
    .map((name) => fs.readFileSync(path.join(scripts, name), 'utf8'));
  const made = Array.from(code.join('\n').matchAll(MADE), ([, name = '']) => name);
  return [...new Set([...elementsOf(fs.readFileSync(path.join(page, 'builder.html'), 'utf8'), PREFIX), ...made])].toSorted((a, b) =>
    a.localeCompare(b),
  );
}

/** A script that registers the elements of a page. */
const loaderOf = (elements: readonly string[]): string =>
  [
    ...elements.map((name, index) => `import { defineCustomElement as define${index} } from './html/${name}.js';`),
    ...elements.map((_, index) => `define${index}();`),
    '',
  ].join('\n');

function writeElements(folders: BrandBuilderFolders, library: string, target: string): number {
  const elementsIn = (page: string): readonly string[] => elementsOf(fs.readFileSync(path.join(folders.page, page), 'utf8'), PREFIX);
  const pages = {
    builder: elementsOfBuilder(folders),
    samples: elementsIn('samples.html'),
    preview: elementsIn('preview.html'),
  };
  const components = path.join(library, 'html');
  const scripts = filesNeeded(Object.values(pages).flat(), (name) => fs.readFileSync(path.join(components, name), 'utf8'));
  fs.mkdirSync(path.join(target, 'html'), { recursive: true });
  for (const name of scripts) {
    fs.copyFileSync(path.join(components, name), path.join(target, 'html', name));
  }
  for (const [page, elements] of Object.entries(pages)) {
    fs.writeFileSync(path.join(target, `${page}-elements.js`), loaderOf(elements));
  }
  return scripts.length;
}

function writeStock({ stock, codeBlockSheet }: BrandBuilderFolders, target: string): void {
  const { families } = fontsSchema.parse(JSON.parse(fs.readFileSync(path.join(stock, 'fonts.json'), 'utf8')));
  const withFiles = Object.entries(families).filter(([, { system }]) => !system);
  writeFonts(
    withFiles.map(([family]) => ({ family, folder: slugOf(family) })),
    path.join(stock, 'fonts'),
    target,
  );
  fs.writeFileSync(path.join(target, 'stock.json'), `${JSON.stringify(stockTextOf(stock, codeBlockSheet))}\n`);
}

/** Writes the folder library of the page, and returns a line that says what was written. The library is built in a temporary folder, which is removed. */
export async function writeBrandBuilder(folders: BrandBuilderFolders, build: BuildLibrary): Promise<string> {
  const target = path.join(folders.page, 'library');
  const work = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'brand-builder-')));
  try {
    const [brandFile, library] = [path.join(work, 'brand.json'), path.join(work, 'library')];
    fs.writeFileSync(brandFile, '{}\n');
    await build(brandFile, library);
    removeInside(folders.page, target);
    const scripts = writeElements(folders, library, target);
    for (const name of BESIDE) {
      fs.copyFileSync(path.join(library, name), path.join(target, name));
    }
    writeStock(folders, target);
    await bundle({
      entryPoints: [path.join(folders.scripts, 'start.ts')],
      outfile: path.join(target, 'builder.js'),
      bundle: true,
      format: 'esm',
      platform: 'browser',
      target: 'es2022',
      minify: true,
      logLevel: 'error',
    });
    return `Wrote the brand builder: ${scripts} scripts.`;
  } finally {
    removeWhole(work);
  }
}
