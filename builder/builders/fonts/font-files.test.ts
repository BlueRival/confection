import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { removeWhole } from '../../pipeline/remove-tree.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { FONTS_FOLDER, FONTS_SHEET, fontFamiliesOf, writeFonts } from './font-files.ts';

const STOCK_FONTS = path.join(STOCK_FOLDER, 'fonts');
const FIRA = { family: 'Fira Code', folder: 'fira-code' };
let to = '';

beforeEach(() => {
  to = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'font-files-')));
});
afterEach(() => {
  removeWhole(to);
});

describe('fontFamiliesOf', () => {
  it('gives each family with font files once, in the order display, text, mono', () => {
    const data = { fonts: { display: { family: 'A', folder: 'a' }, text: { family: 'A', folder: 'a' }, mono: FIRA } };
    expect(fontFamiliesOf(data)).toEqual([{ family: 'A', folder: 'a' }, FIRA]);
  });

  it('gives no family for system fonts', () => {
    expect(fontFamiliesOf({ fonts: { display: { family: 'System UI' }, text: { family: 'System UI' }, mono: { family: 'System Mono' } } })).toEqual(
      [],
    );
  });
});

describe('writeFonts', () => {
  it('writes the stylesheet of the faces and a whole copy of the folder of each family', () => {
    writeFonts([FIRA], STOCK_FONTS, to);
    const sheet = fs.readFileSync(path.join(to, FONTS_SHEET), 'utf8');
    const files = fs.readdirSync(path.join(to, FONTS_FOLDER, 'fira-code')).toSorted();
    expect(files).toEqual(
      fs
        .readdirSync(path.join(STOCK_FONTS, 'fira-code'))
        .filter((file) => !file.endsWith('.spec.ts'))
        .toSorted(),
    );
    expect(files).toContain('LICENSE.txt');
    expect(sheet.match(/@font-face/g)?.length).toBeGreaterThan(0);
    expect(sheet).toContain('font-family: "Fira Code"');
    for (const address of sheet.matchAll(/url\("([^"]+)"\)/g)) {
      expect(fs.existsSync(path.join(to, address[1] ?? ''))).toBe(true);
    }
  });

  it('writes the stylesheet alone for a build with system fonts only', () => {
    writeFonts([], STOCK_FONTS, to);
    expect(fs.readdirSync(to).toSorted()).toEqual([FONTS_FOLDER, FONTS_SHEET]);
    expect(fs.readdirSync(path.join(to, FONTS_FOLDER))).toEqual([]);
    expect(fs.readFileSync(path.join(to, FONTS_SHEET), 'utf8')).not.toContain('@font-face');
  });

  it.each([
    [
      'a family that the stock does not have',
      { family: 'Gone', folder: 'gone' },
      'The font family "Gone" has no folder with font files in the stock',
    ],
    ['a folder that leaves the stock', { family: 'Out', folder: path.join('..', 'tokens') }, 'is not inside'],
    ['a folder with no name', { family: 'None', folder: '' }, 'is not inside'],
  ])('stops at %s', (_what, font, message) => {
    expect(() => writeFonts([font], STOCK_FONTS, to)).toThrow(message);
  });
});
