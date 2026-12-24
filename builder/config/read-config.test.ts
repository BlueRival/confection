import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { removeWhole } from '../pipeline/remove-tree.ts';
import { parseConfig } from './parse-config.ts';
import { readConfig } from './read-config.ts';

let base = '';
beforeAll(() => {
  base = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'read-config-'));
  fs.mkdirSync(path.join(base, 'brand'));
  fs.writeFileSync(path.join(base, 'brand', 'config.json'), '{ "prefix": "acme" }');
  fs.writeFileSync(path.join(base, 'broken.json'), '{');
});
afterAll(() => removeWhole(base));

it('reads the file, and starts the relative paths of the config at its folder', () => {
  expect(readConfig('brand/config.json', base)).toEqual({ config: parseConfig({ prefix: 'acme' }), references: path.join(base, 'brand') });
});

it('gives the default config without a file', () => {
  expect(readConfig(undefined, base)).toEqual({ config: parseConfig({}), references: base });
});

it.each(['none.json', 'broken.json'])('names the file %s, which cannot be read', (file) => {
  expect(() => readConfig(file, base)).toThrow(`The config file ${path.join(base, file)} cannot be read: `);
});
