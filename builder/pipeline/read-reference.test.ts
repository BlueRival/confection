import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { BuilderError } from './builder-error.ts';
import { referenceReader } from './read-reference.ts';
import { removeWhole } from './remove-tree.ts';

let base = '';
beforeAll(() => {
  base = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'read-reference-'));
  fs.mkdirSync(path.join(base, 'images'));
  fs.writeFileSync(path.join(base, 'images', 'logo.svg'), '<svg/>');
});
afterAll(() => removeWhole(base));

it('reads a file by its path from the folder, or by its whole path', () => {
  const read = referenceReader(base);
  expect(read('images/logo.svg').toString()).toBe('<svg/>');
  expect(read(path.join(base, 'images', 'logo.svg')).toString()).toBe('<svg/>');
});

it('names the file that cannot be read, with its whole path', () => {
  expect(() => referenceReader(base)('none.svg')).toThrow(BuilderError);
  expect(() => referenceReader(base)('none.svg')).toThrow(`The file ${path.join(base, 'none.svg')} cannot be read`);
});
