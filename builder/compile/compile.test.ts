import fs from 'node:fs';
import { builtinModules } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { removeWhole } from '../pipeline/remove-tree.ts';
import { compileAll } from './compile.ts';
import { replaceAll } from './runtimes.ts';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
let output = '';
const text = (...parts: string[]): string => fs.readFileSync(path.join(output, ...parts), 'utf8');
// The packages that a file imports, without the modules of Node and the files beside it.
const packagesOf = (source: string): readonly string[] => {
  const names = [...source.matchAll(/^(?:import|export)\b[^'";]*["']([^'"$]+)["'];?$/gm)].map((found) => found[1] ?? '');
  return [...new Set(names.filter((name) => !name.startsWith('.') && !name.startsWith('node:') && !builtinModules.includes(name)))].toSorted();
};
const NAME = /^(?:@[^/]+\/)?[^/]+/;

beforeAll(async () => {
  output = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'compile-'));
  await compileAll(output);
});
afterAll(() => removeWhole(output));

describe('what is compiled once for every library', () => {
  it('has a command that Node starts by itself and that imports only what is installed with it', () => {
    const { dependencies } = z
      .object({ dependencies: z.record(z.string(), z.string()) })
      .parse(JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')));
    expect(text('confection.js').startsWith('#!/usr/bin/env node\n')).toBe(true);
    expect(
      packagesOf(text('confection.js'))
        .map((name) => NAME.exec(name)?.[0])
        .filter((name) => !Object.keys(dependencies).includes(name ?? '')),
    ).toEqual([]);
  });

  it('has a Stencil config with the generators of the wrappers inside, and the helpers of Angular beside it', () => {
    expect(packagesOf(text('stencil.config.js'))).toEqual(['esbuild']);
    expect(text('stencil.config.js')).not.toContain('__dirname, "..", "angular-component-lib"');
    expect(fs.readdirSync(path.join(output, 'angular-component-lib'))).toContain('utils.ts');
  });

  it.each([
    { framework: 'react', call: 'createComponent' },
    { framework: 'vue', call: 'defineContainer' },
  ])('has a runtime for $framework that needs $framework alone', async ({ framework, call }) => {
    const files = fs.readdirSync(path.join(output, 'runtimes', framework));
    expect([...new Set(files.flatMap((file) => packagesOf(text('runtimes', framework, file))))]).toEqual([framework]);
    expect(text('runtimes', framework, 'runtime.js')).toMatch(new RegExp(`export \\{[^}]*\\b${call}\\b`));
  });

  it('has the license of every package with code in a library', () => {
    const names = [...text('THIRD-PARTY-LICENSES.txt').matchAll(/^=+\n(\S+)\n=+$/gm)].map(([, name]) => name);
    expect(names).toEqual([
      '@stencil/core',
      '@stencil/react-output-target',
      '@stencil/vue-output-target',
      '@stencil/angular-output-target',
      '@lit/react',
    ]);
  });

  it('stops when a text that it replaces is not there any more', () => {
    expect(replaceAll("from './types'", [["'./types'", "'./own.js'"]], 'a.d.ts')).toBe("from './own.js'");
    expect(() => replaceAll('nothing', [['./types', './own.js']], 'a.d.ts')).toThrow('a.d.ts does not contain ./types');
  });
});
