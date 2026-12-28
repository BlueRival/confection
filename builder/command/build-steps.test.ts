// The steps of a build that finishes, each as a mock that writes one file: what the folder of the user holds afterwards.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { removeWhole } from '../pipeline/remove-tree.ts';
import { buildPackage } from './build-package.ts';
import { makeWorkFolder } from './work-folder.ts';

// Adds the name of the step to the file that all of them write, so the file holds their order.
const step = vi.hoisted(() => (name: string) => async (first: string, second?: string) => {
  const { appendFileSync, mkdirSync, writeFileSync } = await import('node:fs');
  const work = name.startsWith('compile') ? String(second) : first;
  mkdirSync(`${work}/dist`, { recursive: true });
  appendFileSync(`${work}/dist/steps.txt`, `${name}\n`);
  writeFileSync(`${work}/dist/docs.json`, '{}');
  return ['a line of the report'];
});
vi.mock('../build-library.ts', () => ({ buildLibrary: step('build') }));
vi.mock('../finish-library.ts', () => ({ finishLibrary: step('finish') }));
vi.mock('./compile-library.ts', () => ({ compileComponents: step('compile components'), compileWrappers: step('compile wrappers') }));

const CONFECTION = path.resolve(import.meta.dirname, '..', '..');
const isPart = (file: string): boolean => !file.includes('components');
let base = '';
const at = (...parts: string[]): string => path.join(base, ...parts);
// Installs packages in the application, each as a folder with its name.
const install = (...names: readonly string[]): void => {
  for (const name of names) {
    fs.mkdirSync(at('node_modules', name), { recursive: true });
    fs.writeFileSync(at('node_modules', name, 'package.json'), JSON.stringify({ name }));
  }
};

beforeEach(() => {
  base = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'build-steps-'));
  fs.writeFileSync(at('brand.json'), '{ "prefix": "acme" }');
});
afterEach(() => {
  vi.unstubAllEnvs();
  removeWhole(base);
});

it('writes the library after every step, in their order, without what only Confection reads', async () => {
  const built = await buildPackage({ confection: CONFECTION, application: base }, { config: 'brand.json', out: 'packages/acme-ui', isPart });
  expect(built).toEqual({ name: 'acme-ui', out: at('packages', 'acme-ui'), prefix: 'acme', angular: false, report: ['a line of the report'] });
  expect(fs.readFileSync(path.join(built.out, 'steps.txt'), 'utf8')).toBe('build\ncompile components\nfinish\ncompile wrappers\n');
  expect(fs.readdirSync(built.out).toSorted()).toEqual(['LICENSE', 'NOTICE', 'package.json', 'steps.txt']);
  expect(JSON.parse(fs.readFileSync(path.join(built.out, 'package.json'), 'utf8'))).toMatchObject({ name: 'acme-ui' });
});

it('offers Angular when the application has its compiler', async () => {
  install('@angular/compiler-cli', '@angular/core', 'rxjs', 'tslib');
  const built = await buildPackage({ confection: CONFECTION, application: base }, { config: 'brand.json', out: 'ui', name: '@acme/ui', isPart });
  expect(built).toMatchObject({ name: '@acme/ui', angular: true });
  expect(JSON.parse(fs.readFileSync(path.join(built.out, 'package.json'), 'utf8'))).toHaveProperty(['exports', './angular']);
});

it('names a package that the compiler of Angular needs and the application does not have, and leaves no work folder', () => {
  fs.mkdirSync(at('tmp'));
  vi.stubEnv('TMPDIR', at('tmp'));
  install('@angular/compiler-cli', '@angular/core');
  expect(() =>
    makeWorkFolder({ confection: CONFECTION, packageJson: {}, angularCompiler: at('node_modules', '@angular', 'compiler-cli'), isPart }),
  ).toThrow('The package rxjs is not installed');
  expect(fs.readdirSync(at('tmp'))).toEqual([]);
});
