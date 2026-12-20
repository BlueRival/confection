// The demo of each brand: what is copied from the library that the command builds, and what is left out or removed.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { removeWhole } from '../pipeline/remove-tree.ts';
import { commandBuild, writeDemos } from './write-demos.ts';
import type { BuildLibrary } from './write-demos.ts';

let folder = '';
const write = (file: string, text: string): void => {
  fs.mkdirSync(path.dirname(path.join(folder, file)), { recursive: true });
  fs.writeFileSync(path.join(folder, file), text);
};
const filesIn = (sub: string): string[] =>
  (fs.readdirSync(path.join(folder, sub), { recursive: true, withFileTypes: true }) as fs.Dirent[])
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(path.join(folder, sub), path.join(entry.parentPath, entry.name)))
    .toSorted();

// A mock of the command: it writes a small library whose elements start with the prefix of the brand file, and notes each brand file it was given.
const built: string[] = [];
const build: BuildLibrary = async (brandFile, out) => {
  built.push(path.basename(brandFile));
  const { prefix = 'cf' } = JSON.parse(fs.readFileSync(brandFile, 'utf8')) as { prefix?: string };
  const files: Record<string, string> = {
    [`dist/components/${prefix}-button.js`]: 'import"./p-1.js";',
    [`dist/components/${prefix}-card.js`]: 'import"./p-2.js";',
    'dist/components/p-1.js': '',
    'dist/components/p-2.js': '',
    'dist/components/tokens.css': `/* ${brandFile} */`,
    'dist/components/elements.css': '',
    'dist/components/icons.css': '',
    'dist/components/define-all.js': '',
    'dist/fonts/fonts.css': '',
    'dist/fonts/inter/inter.woff2': '',
    'dist/THIRD-PARTY-LICENSES.txt': '',
    'dist/react/components.js': '',
    LICENSE: '',
  };
  await Promise.resolve();
  for (const [file, text] of Object.entries(files)) {
    write(path.relative(folder, path.join(out, file)), text);
  }
};

beforeEach(() => {
  folder = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'write-demos-')));
  built.length = 0;
  write('public/brands/harbor.json', '{}');
  write('public/brands/acme.json', '{"prefix":"acme"}');
  write('public/brands/notes.txt', '');
  write('public/demo/harbor.html', '<cf-button>Save</cf-button>');
  write('public/demo/acme.html', '<acme-card></acme-card>');
  write('public/demo/harbor/components/p-old.js', '');
});
afterEach(() => removeWhole(folder));

const run = (): Promise<string[]> => writeDemos(path.join(folder, 'public'), build);

describe('the demo of each brand', () => {
  it('builds each brand file once, and says how many scripts each demo has', async () => {
    expect((await run()).toSorted()).toEqual(['Wrote the demo of acme: 2 scripts.', 'Wrote the demo of harbor: 2 scripts.']);
    expect(built.toSorted()).toEqual(['acme.json', 'harbor.json']);
  });

  it('has the scripts its page loads, the styles, the fonts and the licenses, and nothing else of the library', async () => {
    await run();
    expect(filesIn('public/demo/harbor')).toEqual([
      'LICENSE',
      'THIRD-PARTY-LICENSES.txt',
      'components/cf-button.js',
      'components/elements.css',
      'components/icons.css',
      'components/p-1.js',
      'components/tokens.css',
      'fonts/fonts.css',
      'fonts/inter/inter.woff2',
    ]);
  });

  it('takes the elements of the prefix that the brand file sets, from the library of that brand', async () => {
    await run();
    expect(filesIn('public/demo/acme').filter((file) => file.endsWith('.js'))).toEqual(['components/acme-card.js', 'components/p-2.js']);
    expect(fs.readFileSync(path.join(folder, 'public/demo/acme/components/tokens.css'), 'utf8')).toContain('acme.json');
  });

  it('removes what an earlier run wrote', async () => {
    await run();
    expect(fs.existsSync(path.join(folder, 'public/demo/harbor/components/p-old.js'))).toBe(false);
  });

  it('fails on a page that names an element the library does not have', async () => {
    write('public/demo/harbor.html', '<cf-missing></cf-missing>');
    await expect(run()).rejects.toThrow('cf-missing.js');
  });
});

describe('the build by the command', () => {
  it('runs the script with the words build, the brand file and --out, in the folder above the one it writes', async () => {
    write('command.js', "import fs from 'node:fs';\nfs.writeFileSync('said.json', JSON.stringify(process.argv.slice(2)));\n");
    await commandBuild(path.join(folder, 'command.js'))('brand.json', path.join(folder, 'out'));
    expect(JSON.parse(fs.readFileSync(path.join(folder, 'said.json'), 'utf8'))).toEqual(['build', 'brand.json', '--out', path.join(folder, 'out')]);
  });

  it('fails when the command fails', async () => {
    write('command.js', 'process.exit(3);');
    await expect(commandBuild(path.join(folder, 'command.js'))('brand.json', path.join(folder, 'out'))).rejects.toThrow();
  });
});
