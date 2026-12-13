// The measuring of fonts in the browser, with files of the stock in the place of the font of a brand. One browser measures them all.
import { beforeAll, describe, expect, it } from 'vitest';
import { stockFonts } from '../builder/font-match/match-font.ts';
import { measureFonts } from '../builder/font-match/measure-fonts.ts';
import { kindOf, rankFonts } from '../builder/font-match/rank.ts';
import type { MeasuredFont } from '../builder/font-match/rank.ts';

const KINDS = { Inter: 'sans serif', 'Source Serif 4': 'serif', Aleo: 'serif', 'JetBrains Mono': 'monospace' } as const;
const fonts = stockFonts().filter(({ name }) => name in KINDS);

describe('fonts measured in the browser', () => {
  let measured: readonly MeasuredFont[] = [];
  beforeAll(async () => {
    const measurements = await measureFonts(fonts);
    measured = fonts.flatMap(({ name: family }, index) => measurements.slice(index, index + 1).map((measurement) => ({ family, measurement })));
  });

  it('come out as the kind they are', () => {
    expect(Object.fromEntries(measured.map(({ family, measurement }) => [family, kindOf(measurement)]))).toEqual(KINDS);
  });

  it('are each closest to themselves, and apart from the others', () => {
    for (const { family, measurement } of measured) {
      const [first, second] = rankFonts(measurement, measured);
      expect(first).toEqual({ family, difference: 0, likeness: 'close' });
      expect(second?.difference ?? 1).toBeGreaterThan(0.2);
    }
  });

  it('have strokes of one thickness in a slab serif and of two in a book serif', () => {
    const contrastOf = (family: string): number => measured.find((font) => font.family === family)?.measurement.contrast ?? 0;
    expect(contrastOf('Source Serif 4') / contrastOf('Aleo')).toBeGreaterThan(1.5);
  });
});

it('a file that is no font stops the measuring with its name', async () => {
  await expect(measureFonts([{ name: 'notes.txt', bytes: Buffer.from('no font') }])).rejects.toThrow('notes.txt is not a font file');
});
