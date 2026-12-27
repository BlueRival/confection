import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { matchFont, runMatch, stockFonts } from './match-font.ts';
import { kindOf, rankFonts } from './rank.ts';
import type { Measurement } from './rank.ts';
import { reportLines } from './report.ts';

// A sans serif font of even strokes whose one letter is a picture of four points.
const SANS: Measurement = { width: 1, offCenter: 0, digitSpread: 0, narrow: 0.25, wide: 0.9, foot: 1, contrast: 1.2, pictures: [[255, 255, 0, 0]] };
const SERIF: Measurement = { ...SANS, foot: 2.5 };
const font = (family: string, change: Partial<Measurement>) => ({ family, measurement: { ...SANS, ...change } });

describe('the kind of a font', () => {
  it.each([
    { name: 'a foot as wide as the leg', change: {}, kind: 'sans serif' },
    { name: 'a flared foot', change: { foot: 1.13 }, kind: 'sans serif' },
    { name: 'a wide foot', change: { foot: 2.1 }, kind: 'serif' },
    { name: 'letters of one width, with serifs or not', change: { narrow: 0.6, wide: 0.6, foot: 4 }, kind: 'monospace' },
  ])('follows from $name: $kind', ({ change, kind }) => {
    expect(kindOf({ ...SANS, ...change })).toBe(kind);
  });
});

const points = (filled: number) => Array.from({ length: 100 }, (_, index) => (index < filled ? 255 : 0));

describe('the closest font', () => {
  it('is the same font, at a difference of 0, then the one with more ink in the same place, and last one that draws nothing', () => {
    const stock = [font('Blank', { pictures: [] }), font('Near', { pictures: [[255, 0, 0, 0]] }), font('Same', {})];
    expect(rankFonts(SANS, stock)).toEqual([
      { family: 'Same', difference: 0, likeness: 'close' },
      { family: 'Near', difference: 1 / 3, likeness: 'close' },
      { family: 'Blank', difference: 1, likeness: 'different' },
    ]);
  });

  it('is called similar when it is a little further than close', () => {
    const own = { ...SANS, pictures: [points(100)] };
    const stock = [50, 43, 40].map((filled) => ({ family: `${filled}`, measurement: { ...SANS, pictures: [points(filled)] } }));
    expect(rankFonts(own, stock).map(({ likeness }) => likeness)).toEqual(['close', 'similar', 'different']);
  });

  it('takes the same room, and has strokes of the same contrast, when the letters are alike', () => {
    expect(rankFonts(SANS, [font('Wide', { width: 1.3 }), font('Level', { width: 1.1 })]).map(({ family }) => family)).toEqual(['Level', 'Wide']);
    expect(rankFonts(SANS, [font('Hairline', { contrast: 6 }), font('Even', { contrast: 1.3 })]).map(({ family }) => family)).toEqual([
      'Even',
      'Hairline',
    ]);
  });

  it('is never of another kind, however alike the letters are', () => {
    expect(rankFonts(SERIF, [font('Sans', {}), font('Serif', { foot: 3, width: 2 })]).map(({ family }) => family)).toEqual(['Serif']);
  });
});

describe('the report', () => {
  it('names the three closest fonts and gives the setting for the config', () => {
    const stock = [1, 1.1, 1.2, 1.3].map((width) => font(`Font ${width}`, { width }));
    expect(reportLines('brand.woff2', SANS, stock)).toEqual([
      'brand.woff2 is a sans serif font. The closest fonts of the stock:',
      '1. Font 1: close, difference 0.00',
      '2. Font 1.1: close, difference 0.10',
      '3. Font 1.2: close, difference 0.18',
      'Config for Font 1: {"type":{"headings":{"family":"Font 1"},"body":{"family":"Font 1"}}}',
    ]);
  });

  it('puts a monospace font in the role of code, and says when the stock has nothing close', () => {
    const mono = { narrow: 0.6, wide: 0.6 };
    expect(reportLines('brand.ttf', { ...SANS, ...mono }, [font('Code', { ...mono, width: 2 })]).slice(2)).toEqual([
      'No font of the stock is close to this one. Code is the nearest.',
      'Config for Code: {"type":{"plain":{"family":"Code"}}}',
    ]);
    expect(reportLines('brand.ttf', SERIF, [])).toContain('The stock has no serif font.');
  });

  it('says what makes the brand font itself hard to lay out', () => {
    expect(reportLines('brand.ttf', { ...SANS, offCenter: 0.19, digitSpread: 0.1 }, [font('Font', {})]).slice(3)).toEqual([
      'The brand font itself sits 0.19 em too high in its line, so its text looks off center in buttons and fields.',
      'The digits of the brand font have different widths, so numbers in a column do not line up.',
    ]);
    expect(reportLines('brand.ttf', { ...SANS, offCenter: -0.06 }, [])[2]).toContain('0.06 em too low');
  });
});

describe('the command', () => {
  it('measures the file of the brand with every font of the stock, and keeps each measurement with its family', async () => {
    const file = path.resolve(import.meta.dirname, '..', 'stock', 'fonts', 'inter', 'faces.json');
    const lines = await matchFont(file, async (fonts) => fonts.map((_, index) => ({ ...SANS, width: index === 0 ? 5 : index })));
    expect(lines[1]).toBe(`1. ${stockFonts()[4]?.name}: close, difference 0.00`);
  });

  it.each([
    { name: 'no file', file: undefined, message: 'Give the path of a font file: npm run -s match:font -- <font file>' },
    { name: 'a file that could not be measured', file: import.meta.filename, message: 'match-font.test.ts was not measured' },
  ])('says what is wrong and fails with $name', async ({ file, message }) => {
    const printed: string[] = [];
    expect(
      await runMatch(
        file,
        async () => [],
        (line) => printed.push(line),
      ),
    ).toBe(1);
    expect(printed).toEqual([message]);
  });

  it('stops when the font of the brand was not measured', async () => {
    await expect(matchFont(import.meta.filename, async () => Promise.resolve([]))).rejects.toThrow('match-font.test.ts was not measured');
  });

  it('prints the report and ends well', async () => {
    const printed: string[] = [];
    expect(
      await runMatch(
        import.meta.filename,
        async (fonts) => fonts.map(() => SANS),
        (line) => printed.push(line),
      ),
    ).toBe(0);
    expect(printed[0]).toBe('match-font.test.ts is a sans serif font. The closest fonts of the stock:');
  });
});
