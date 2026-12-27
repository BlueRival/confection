// The size of the window of a sample while a person moves its edges.
import * as fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { allowed, largest, outset, SMALLEST, stepOf, widthAt } from './window-size.ts';

const PLACE = { column: 1000, page: 1300 };

describe('the size of a window', () => {
  it('is what a person asks for, between the smallest and what fits the page', () => {
    expect(allowed({ width: 700.4, height: 300 }, PLACE)).toEqual({ width: 700, height: 300 });
    expect(allowed({ width: 1, height: 1 }, PLACE)).toEqual(SMALLEST);
    expect(allowed({ width: 9999, height: 9999 }, PLACE)).toEqual(largest(PLACE));
  });

  it('can be wider than the column of text, and not narrower than the column where the page is small', () => {
    expect(largest(PLACE).width).toBe(1260);
    expect(largest({ column: 380, page: 400 }).width).toBe(380);
  });
});

describe('the right edge of a window', () => {
  it('stays under the pointer, inside the column and outside of it', async () => {
    await fc.assert(
      fc.property(fc.integer({ min: 240, max: 1130 }), (pointer) => {
        const width = widthAt(pointer, PLACE);
        expect(width - outset(width, PLACE)).toBeCloseTo(pointer);
      }),
    );
  });
});

describe('the keys of an edge', () => {
  it('move it by a small step, and by a large one with the Shift key', () => {
    expect(stepOf('ArrowRight', false)).toEqual({ width: 10, height: 0 });
    expect(stepOf('ArrowLeft', true)).toEqual({ width: -100, height: 0 });
    expect(stepOf('ArrowDown', true)).toEqual({ width: 0, height: 100 });
    expect(stepOf('ArrowUp', false)).toEqual({ width: 0, height: -10 });
    expect(stepOf('Tab', false)).toBeUndefined();
  });
});
