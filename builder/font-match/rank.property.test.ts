// Property tests of the ranking of stock fonts. The measurements come from a font file of the user, so any font the browser can draw must rank.
import { describe, expect, it } from 'vitest';
import * as fc from 'fast-check';
import { kindOf, rankFonts } from './rank.ts';
import type { Measurement } from './rank.ts';

// A fixed seed: a failing run fails the same way every time, and fast-check prints the value that failed.
const RUNS = { seed: 20261220, numRuns: 200 } as const;

const length = fc.double({ min: 0.05, max: 5, noNaN: true });
// A letter may draw no ink at all, as in a font whose letters are empty.
const picture = fc.oneof(fc.constant([0, 0, 0, 0]), fc.array(fc.integer({ min: 0, max: 255 }), { minLength: 4, maxLength: 4 }));
const measurement: fc.Arbitrary<Measurement> = fc.record({
  width: length,
  offCenter: fc.double({ min: -1, max: 1, noNaN: true }),
  digitSpread: fc.double({ min: 0, max: 1, noNaN: true }),
  narrow: length,
  wide: length,
  foot: fc.double({ min: 0.5, max: 3, noNaN: true }),
  contrast: length,
  pictures: fc.array(picture, { minLength: 3, maxLength: 3 }),
});
const stock = fc.array(fc.record({ family: fc.string({ minLength: 1 }), measurement }), { maxLength: 8 });

describe('the ranking of the stock for any font', () => {
  it('holds each stock font of the same kind once, with a finite difference of 0 or more, the most alike first', async () => {
    await fc.assert(
      fc.property(measurement, stock, (brand, fonts) => {
        const ranked = rankFonts(brand, fonts);
        expect(ranked).toHaveLength(fonts.filter((font) => kindOf(font.measurement) === kindOf(brand)).length);
        for (const [index, match] of ranked.entries()) {
          expect(Number.isFinite(match.difference) && match.difference >= 0).toBe(true);
          if (index > 0) {
            expect(match.difference).toBeGreaterThanOrEqual(ranked[index - 1]?.difference ?? 0);
          }
        }
      }),
      RUNS,
    );
  });

  it('puts a stock font measured the same as the brand first, as close, with a difference of 0', async () => {
    await fc.assert(
      fc.property(measurement, stock, (brand, fonts) => {
        const [first] = rankFonts(brand, [{ family: 'same', measurement: brand }, ...fonts]);
        expect(first?.difference).toBe(0);
        expect(first?.likeness).toBe('close');
      }),
      RUNS,
    );
  });
});
