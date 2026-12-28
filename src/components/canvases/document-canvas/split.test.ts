import * as fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import type { Piece } from '../../../shared/sheet-parts.ts';
import { layoutOf, type Block, type Room } from './split.ts';

const block = (height: number, rules: Partial<Block> = {}): Block => ({ height, startsSheet: false, endsSheet: false, keepsNext: false, ...rules });
const ROOM = { height: 100, gap: 10 };
const sheetsOf = (blocks: readonly Block[], room: Room): number[] => layoutOf(blocks, room).places.map(({ sheet }) => sheet);

/** A table with a caption and a header row of 20 together, the header row alone 10, and rows of these heights. */
const table = (...heights: number[]): Block => ({
  ...block(20 + heights.reduce((sum, height) => sum + height, 0)),
  pieces: { lead: 20, repeated: 10, list: heights.map((height) => ({ height, before: 0 })) },
});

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

describe('a block with pieces that is longer than a sheet', () => {
  it('ends each sheet between two pieces, and leaves room for the header row on the next', () => {
    const { places, sheets } = layoutOf([table(30, 30, 30, 30, 30, 30)], ROOM);
    expect(places).toEqual([
      {
        sheet: 0,
        breaks: [
          { piece: 2, rest: 20 },
          { piece: 5, rest: 0 },
        ],
      },
    ]);
    expect(sheets).toEqual([
      { used: 80, above: 0, goesOn: true },
      { used: 100, above: 100, goesOn: true },
      { used: 40, above: 40, goesOn: false },
    ]);
  });

  it('starts below the block before it, and the block after it stands below its last piece', () => {
    const { places, sheets } = layoutOf([block(20), table(30, 30, 30), block(20)], ROOM);
    expect(places.map(({ sheet, breaks }) => [sheet, breaks.map(({ piece }) => piece)])).toEqual([
      [0, []],
      [0, [1]],
      [1, []],
    ]);
    expect(sheets[1]).toEqual({ used: 100, above: 80, goesOn: false });
  });

  it('starts on the next sheet when its first piece has no room, and takes a heading with it', () => {
    expect(sheetsOf([block(60), table(30, 30, 30)], ROOM)).toEqual([0, 1]);
    expect(sheetsOf([block(50), block(10, { keepsNext: true }), table(30, 30, 30)], ROOM)).toEqual([0, 1, 1]);
    expect(sheetsOf([block(10), block(10, { keepsNext: true }), table(10, 40, 40)], ROOM)).toEqual([0, 0, 0]);
  });

  it('stays whole when it fits on one sheet', () => {
    expect(layoutOf([block(50), table(30, 30)], ROOM).places).toEqual([
      { sheet: 0, breaks: [] },
      { sheet: 1, breaks: [] },
    ]);
  });

  it('leaves out the space before a piece that starts a sheet', () => {
    const list: Piece[] = [45, 45, 45].map((height, index) => ({ height, before: index === 0 ? 0 : 10 }));
    const { places, sheets } = layoutOf([{ ...block(155), pieces: { lead: 0, repeated: 0, list } }], ROOM);
    expect(places[0]?.breaks).toEqual([{ piece: 2, rest: 0 }]);
    expect(sheets[1]?.used).toBe(45);
  });

  it('gives a piece that is taller than a sheet a sheet that is longer', () => {
    const { places, sheets } = layoutOf([table(30, 200, 30)], ROOM);
    expect(places[0]?.breaks).toEqual([
      { piece: 1, rest: 50 },
      { piece: 2, rest: 0 },
    ]);
    expect(sheets.map(({ used }) => used)).toEqual([50, 210, 40]);
  });

  it('overfills no sheet and loses no piece, whatever the heights', async () => {
    const heights = fc.array(fc.integer({ min: 1, max: 80 }), { minLength: 1, maxLength: 60 });
    await fc.assert(
      fc.property(heights, fc.integer({ min: 0, max: 100 }), (rows, first) => {
        const { places, sheets } = layoutOf([block(first), table(...rows), block(10)], ROOM);
        expect(Math.max(...sheets.map(({ used }) => used))).toBeLessThanOrEqual(ROOM.height);
        const pieces = (places[1]?.breaks ?? []).map(({ piece }) => piece);
        expect(pieces).toEqual([...new Set(pieces)].toSorted((a, b) => a - b));
        expect(places[2]?.sheet).toBeLessThanOrEqual(sheets.length - 1);
        expect(places[2]?.sheet).toBeGreaterThanOrEqual((places[1]?.sheet ?? 0) + pieces.length);
      }),
    );
  });
});
