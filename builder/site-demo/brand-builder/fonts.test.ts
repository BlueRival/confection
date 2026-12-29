import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { valueAt } from './brand-file.ts';
import { fontGroups, fontsOf, withFont } from './fonts.ts';

const fonts = fontsOf(fs.readFileSync(path.join(STOCK_FOLDER, 'fonts.json'), 'utf8'));
const families = (use: 'headings' | 'body' | 'plain') => fontGroups(fonts, use).flatMap(({ options }) => options.map(({ value }) => value));
const shown = { headings: 'Aleo', body: 'Inter', plain: 'Fira Code' };

describe('the fonts of the brand builder', () => {
  it('are those of the stock, in the order of the alphabet, each with the letters that draw it', () => {
    expect(fonts.map(({ family }) => family)).toEqual(fonts.map(({ family }) => family).toSorted((a, b) => a.localeCompare(b, 'en')));
    expect(fonts.find(({ family }) => family === 'Inter')).toMatchObject({ mono: false, css: expect.stringContaining('Inter') });
    expect(fonts.find(({ family }) => family === 'Fira Code')?.mono).toBe(true);
  });

  it('for text leave out the fonts whose letters all have the same width', () => {
    expect(families('body')).toContain('Inter');
    expect(families('body').filter((family) => fonts.find((font) => font.family === family)?.mono)).toEqual([]);
  });

  it('for code are only the fonts whose letters all have the same width', () => {
    expect(families('plain')).toContain('Fira Code');
    expect(families('plain').every((family) => fonts.find((font) => font.family === family)?.mono)).toBe(true);
  });

  it('for headings are all of them, and no list names a font twice', () => {
    expect(families('headings')).toHaveLength(fonts.length);
    for (const use of ['headings', 'body', 'plain'] as const) {
      expect(new Set(families(use)).size).toBe(families(use).length);
      expect(fontGroups(fonts, use).every(({ group, options }) => group !== '' && options.length > 0)).toBe(true);
    }
  });

  it('for headings come with the fonts of one width last, because few headings want them', () => {
    const kinds = fontGroups(fonts, 'headings').map(({ options }) =>
      options.every(({ value }) => fonts.find(({ family }) => family === value)?.mono),
    );
    expect(kinds).toEqual([false, false, false, true]);
  });

  it('are shown in their own letters', () => {
    expect(fontGroups(fonts, 'body').flatMap(({ options }) => options)).toContainEqual({
      value: 'Inter',
      label: 'Inter',
      font: expect.stringContaining('Inter'),
    });
  });
});

describe('the font of one use', () => {
  it('is written with the two others, as the preview shows them', () => {
    expect(valueAt(withFont({}, ['body', 'Roboto'], shown), 'type')).toEqual({
      headings: { family: 'Aleo' },
      body: { family: 'Roboto' },
      plain: { family: 'Fira Code' },
    });
  });

  it('leaves the others as the brand file has them, and replaces a kind of font by the font', () => {
    const brand = { type: { headings: { category: 'serif' }, body: { category: 'sans', family: 'Inter' }, plain: { family: 'Courier Prime' } } };
    expect(valueAt(withFont(brand, ['body', 'Roboto'], shown), 'type')).toEqual({
      headings: { category: 'serif' },
      body: { family: 'Roboto' },
      plain: { family: 'Courier Prime' },
    });
  });
});
