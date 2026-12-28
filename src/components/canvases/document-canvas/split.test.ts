import * as fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { sheetsOf, type Block } from './split.ts';

const block = (height: number, rules: Partial<Block> = {}): Block => ({ height, startsSheet: false, endsSheet: false, keepsNext: false, ...rules });
const ROOM = { height: 100, gap: 10 };

describe('the sheet of each block', () => {
  it('fills a sheet, with the space between the blocks, and goes on with the next', () => {
    expect(sheetsOf([block(45), block(45), block(45)], ROOM)).toEqual([0, 0, 1]);
    expect(sheetsOf([block(45), block(46)], ROOM)).toEqual([0, 1]);
  });

  it('has no sheet without a block', () => {
    expect(sheetsOf([], ROOM)).toEqual([]);
  });

  it('starts a sheet before or after a block that asks for it, and never an empty first one', () => {
    expect(sheetsOf([block(10, { startsSheet: true }), block(10, { startsSheet: true }), block(10)], ROOM)).toEqual([0, 1, 1]);
    expect(sheetsOf([block(10, { endsSheet: true }), block(10)], ROOM)).toEqual([0, 1]);
  });

  it('takes a heading to the next sheet with the text after it', () => {
    expect(sheetsOf([block(50), block(20, { keepsNext: true }), block(30)], ROOM)).toEqual([0, 1, 1]);
    expect(sheetsOf([block(50), block(10, { keepsNext: true }), block(10, { keepsNext: true }), block(30)], ROOM)).toEqual([0, 1, 1, 1]);
  });

  it('gives a block that is taller than a sheet a sheet of its own', () => {
    expect(sheetsOf([block(20), block(300), block(20)], ROOM)).toEqual([0, 1, 2]);
  });

  it('keeps the order, leaves no sheet out, and overfills none that has blocks free to move', async () => {
    const heights = fc.array(fc.integer({ min: 1, max: 100 }), { minLength: 1, maxLength: 40 });
    await fc.assert(
      fc.property(heights, (all) => {
        const sheets = sheetsOf(
          all.map((height) => block(height)),
          ROOM,
        );
        const steps = sheets.map((sheet, index) => sheet - (sheets[index - 1] ?? 0));
        expect(steps.every((step) => step === 0 || step === 1)).toBe(true);
        const used = new Map<number, number>();
        sheets.forEach((sheet, index) => used.set(sheet, (used.has(sheet) ? (used.get(sheet) ?? 0) + ROOM.gap : 0) + (all[index] ?? 0)));
        expect(Math.max(...used.values())).toBeLessThanOrEqual(ROOM.height);
      }),
    );
  });
});
