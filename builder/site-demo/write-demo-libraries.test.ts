// The demo library of each brand: the application that its Storybook is built from, and what the page gets.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { removeWhole } from '../pipeline/remove-tree.ts';
import { commandBrowser, MADE_FROM, writeDemoLibraries } from './write-demo-libraries.ts';
import type { BuildBrowser, DemoFolders } from './write-demo-libraries.ts';
import type { BuildLibrary } from './write-demos.ts';

let root = '';
let folders: DemoFolders;
const at = (...parts: string[]): string => path.join(root, ...parts);
const write = (file: string, text: string): void => {
  fs.mkdirSync(path.dirname(at(file)), { recursive: true });
  fs.writeFileSync(at(file), text);
};
const read = (...parts: string[]): string => fs.readFileSync(at(...parts), 'utf8');

// A mock of the command: the library says which brand file it was built from.
const build: BuildLibrary = async (brandFile, out) => {
  await Promise.resolve();
  fs.mkdirSync(out);
  fs.writeFileSync(path.join(out, 'library.json'), path.basename(brandFile));
  fs.writeFileSync(path.join(out, 'LICENSE'), 'the license');
  fs.writeFileSync(path.join(out, 'NOTICE'), 'the copyright');
  fs.writeFileSync(path.join(out, 'THIRD-PARTY-LICENSES.txt'), 'the fonts');
};
// A mock of Storybook: it writes what it finds of the library and of its set-up.
const browse: BuildBrowser = async (application, out) => {
  await Promise.resolve();
  fs.mkdirSync(out);
  fs.copyFileSync(path.join(application, 'node_modules', 'design-system', 'library.json'), path.join(out, 'index.html'));
  fs.copyFileSync(path.join(application, '.storybook', 'main.js'), path.join(out, 'main.js'));
};
const run = (): Promise<string[]> => writeDemoLibraries(folders, build, browse);

beforeEach(() => {
  root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'demo-libraries-')));
  folders = { root: path.resolve(import.meta.dirname, '..', '..'), brands: at('brands'), libraries: at('libraries'), work: at('work') };
  write('brands/harbor.json', '{"name":"Harbor"}');
  write('brands/orchard.json', '{"name":"Orchard"}');
});
afterEach(() => removeWhole(root));

describe('the demo library of each brand', () => {
  it('is the Storybook of the library of that brand, set up as the README says', async () => {
    expect((await run()).toSorted()).toEqual(['Wrote the demo library of harbor.', 'Wrote the demo library of orchard.']);
    expect(read('libraries/harbor/index.html')).toBe('harbor.json');
    expect(read('libraries/orchard/index.html')).toBe('orchard.json');
    expect(read('libraries/orchard/main.js')).toContain("'design-system/storybook'");
  });

  it('has the licenses of the library and its fonts', async () => {
    await run();
    expect(read('libraries/harbor/LICENSE')).toBe('the license');
    expect(read('libraries/harbor/NOTICE')).toBe('the copyright');
    expect(read('libraries/harbor/THIRD-PARTY-LICENSES.txt')).toBe('the fonts');
  });

  it('says what it was made from', async () => {
    await run();
    expect(JSON.parse(read('libraries/harbor', MADE_FROM))).toEqual({ source: expect.stringMatching(/^[0-9a-f]{64}$/u) });
  });

  it('replaces what an earlier run wrote, and leaves the other files of the page', async () => {
    await run();
    write('libraries/harbor/old.js', '');
    write('libraries/other.txt', 'text');
    await run();
    expect(fs.existsSync(at('libraries/harbor/old.js'))).toBe(false);
    expect(read('libraries/other.txt')).toBe('text');
  });
});

describe('the build by the command of Storybook', () => {
  it('runs the script in the folder of the application, with the folder to write', async () => {
    write('storybook.js', "require('node:fs').writeFileSync('said.json', JSON.stringify(process.argv.slice(2)));\n");
    await commandBrowser(at('storybook.js'))(at('brands'), at('out'));
    expect(JSON.parse(read('brands/said.json'))).toEqual(['build', '--output-dir', at('out'), '--quiet']);
  });
});
