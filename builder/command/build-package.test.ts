// What a build does to the folders of the user when it cannot finish, and the folder that it works in. A build that finishes is tested in minify-tests.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { removeWhole } from '../pipeline/remove-tree.ts';
import { buildPackage } from './build-package.ts';
import { makeWorkFolder, packageFolder } from './work-folder.ts';

const CONFECTION = path.resolve(import.meta.dirname, '..', '..');
const TEMPORARY = os.tmpdir();
let base = '';
const at = (...parts: string[]): string => path.join(base, ...parts);
const build = (config: string, out = 'ui', name?: string) =>
  buildPackage({ confection: CONFECTION, application: base }, { config, out, name, isPart: (file) => !file.includes('components') });

beforeAll(() => {
  base = fs.mkdtempSync(path.join(fs.realpathSync(TEMPORARY), 'build-package-'));
  fs.mkdirSync(at('tmp'));
  // The work folders of these builds are made here, so the test sees those alone.
  process.env['TMPDIR'] = at('tmp');
  fs.writeFileSync(at('brand.json'), '{}');
  fs.writeFileSync(at('wrong.json'), '{ "prefix": 3 }');
  fs.writeFileSync(at('broken.json'), '{');
});
afterAll(() => {
  process.env['TMPDIR'] = TEMPORARY;
  removeWhole(base);
});

describe('a build that cannot finish', () => {
  it.each([
    { what: 'a config that is not there', config: 'none.json', message: 'cannot be read' },
    { what: 'a config that is not JSON', config: 'broken.json', message: 'cannot be read' },
    { what: 'a config that is not valid', config: 'wrong.json', message: 'The config is not valid' },
  ])('says so for $what', async ({ config, message }) => {
    await expect(build(config)).rejects.toThrow(message);
  });

  it('checks the name before it builds', async () => {
    await expect(build('brand.json', 'My UI')).rejects.toThrow('cannot be the name of the package');
  });

  // The source without its components is a source that does not build.
  it('leaves the library of the build before as it was, and removes its work folder', async () => {
    fs.mkdirSync(at('ui', 'dist'), { recursive: true });
    fs.writeFileSync(at('ui', 'package.json'), '{ "confection": { "builtWith": "1.0.0" } }');
    fs.writeFileSync(at('ui', 'dist', 'old.js'), 'old');
    await expect(build('brand.json')).rejects.toThrow();
    expect(fs.readFileSync(at('ui', 'dist', 'old.js'), 'utf8')).toBe('old');
    expect(fs.readdirSync(at('tmp'))).toEqual([]);
  });
});

describe('the folder that a build works in', () => {
  it('has the source and the packages that the source imports, and nothing that was generated', () => {
    const work = makeWorkFolder({
      confection: CONFECTION,
      packageJson: { name: 'ui' },
      angularCompiler: undefined,
      isPart: (file) => !file.includes('components'),
    });
    expect(fs.existsSync(path.join(work, 'src', 'index.ts'))).toBe(true);
    expect(fs.existsSync(path.join(work, 'src', 'generated'))).toBe(false);
    expect(JSON.parse(fs.readFileSync(path.join(work, 'package.json'), 'utf8'))).toEqual({ name: 'ui' });
    expect(['@stencil/core', 'echarts', 'zod'].filter((name) => packageFolder(name, path.join(work, 'package.json')) === undefined)).toEqual([]);
    removeWhole(work);
    // Removing the folder removes the links in it and not what they point to.
    expect(packageFolder('zod', path.join(CONFECTION, 'package.json'))).toBeDefined();
  });

  it('knows that a package is not installed', () => {
    expect(packageFolder('@angular/compiler-cli', at('package.json'))).toBeUndefined();
  });
});
