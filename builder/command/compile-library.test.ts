// Runs the compilers as mocks: scripts that write down how they were called, or that fail.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { removeWhole } from '../pipeline/remove-tree.ts';
import { compileComponents, compileWrappers } from './compile-library.ts';

let base = '';
const at = (...parts: string[]): string => path.join(base, ...parts);
const WRITES = "require('node:fs').writeFileSync(require('node:path').basename(__filename) + '.txt', process.argv.slice(2).join(' '));";
const FAILS = "console.log('select.tsx: a type is wrong'); console.error('1 error'); process.exit(2);";

// Installs a mock of a package with one command.
function install(name: string, command: string, script: string): string {
  const folder = at('confection', 'node_modules', name);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, 'package.json'), JSON.stringify({ name, bin: { [command]: `${command}.cjs` } }));
  fs.writeFileSync(path.join(folder, `${command}.cjs`), script);
  return folder;
}
const called = (): Record<string, string> =>
  Object.fromEntries(fs.readdirSync(at('work')).map((file) => [file.split('.')[0] ?? '', fs.readFileSync(at('work', file), 'utf8')]));

beforeEach(() => {
  base = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'compile-library-'));
  for (const folder of ['confection', 'work']) {
    fs.mkdirSync(at(folder));
  }
  fs.writeFileSync(at('confection', 'package.json'), '{}');
});
afterEach(() => removeWhole(base));

describe('the compilers', () => {
  it('compile the components in the work folder', async () => {
    install('@stencil/core', 'stencil', WRITES);
    await compileComponents(at('confection'), at('work'));
    expect(called()).toEqual({ stencil: 'build --config stencil.config.js' });
  });

  it('compile the wrappers, and those of Angular only with the compiler of the application', async () => {
    install('typescript', 'tsc', WRITES);
    await compileWrappers(at('confection'), at('work'), undefined);
    expect(Object.keys(called())).toEqual(['tsc']);
    await compileWrappers(at('confection'), at('work'), install('@angular/compiler-cli', 'ngc', WRITES));
    expect(called()).toEqual({ ngc: '-p wrappers/angular/tsconfig.json', tsc: '-p wrappers.tsconfig.json --noCheck' });
  });

  it('give everything that a compiler printed when it fails', async () => {
    install('@stencil/core', 'stencil', FAILS);
    await expect(compileComponents(at('confection'), at('work'))).rejects.toThrow('stencil.cjs failed:\nselect.tsx: a type is wrong\n1 error');
  });

  it('are named when they are not installed, or do not have the command', async () => {
    await expect(compileComponents(at('confection'), at('work'))).rejects.toThrow('The package with the command stencil is not installed');
    install('@stencil/core', 'other', WRITES);
    await expect(compileComponents(at('confection'), at('work'))).rejects.toThrow('has no command stencil');
  });
});
