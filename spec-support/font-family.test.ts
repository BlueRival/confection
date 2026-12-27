import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { faultsOfFontFamily } from './font-family.ts';

let folder = '';
const face = (file: string) => ({ style: 'normal', weight: '400', subset: 'latin', unicodeRange: 'U+0000-00FF', file });
const store = (faces: readonly string[], files: readonly string[], license = 'The text.') => {
  fs.writeFileSync(path.join(folder, 'faces.json'), JSON.stringify({ family: 'Mock', license: 'OFL-1.1', source: 'none', faces: faces.map(face) }));
  fs.writeFileSync(path.join(folder, 'LICENSE.txt'), license);
  for (const file of files) {
    fs.writeFileSync(path.join(folder, file), '');
  }
};

beforeEach(() => {
  folder = fs.mkdtempSync(path.join(os.tmpdir(), 'font-family-'));
});
afterEach(() => {
  fs.rmSync(folder, { recursive: true });
});

it('finds nothing wrong with a whole family', () => {
  store(['a.woff2'], ['a.woff2']);
  expect(faultsOfFontFamily(folder)).toEqual([]);
});

it('names a face with no file, a file with no face, and a missing license', () => {
  store(['a.woff2'], ['b.woff2'], ' ');
  expect(faultsOfFontFamily(folder)).toEqual(['no font file a.woff2', 'no face names b.woff2', 'no license']);
});

it('says that a family has no faces', () => {
  store([], []);
  expect(faultsOfFontFamily(folder)).toEqual(['no faces']);
});
