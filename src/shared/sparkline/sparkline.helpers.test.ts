// The numbers of a sparkline: which values count, where the line ends, and where the pen lifts.
import { describe, expect, it } from 'vitest';
import { lastNumber, linePath, numbersOf } from './sparkline.helpers.ts';

describe('the values of a sparkline', () => {
  it('count only numbers: a gap or a text is not a value, and zero is', () => {
    const values = [3, null, 0, undefined, '4', -2] as never[];
    expect(numbersOf(values)).toEqual([3, 0, -2]);
    expect(lastNumber(values)).toBe(5);
    expect(lastNumber([1, 2, null])).toBe(1);
    expect(lastNumber([])).toBe(-1);
    expect(lastNumber([null, null])).toBe(-1);
  });

  it('lift the pen at a gap, so the line has a break and starts again with a move', () => {
    const at = (i: number): number => i * 10;
    const up = (v: number): number => 20 - v;
    expect(linePath([1, 2, null, 3, 4], at, up)).toBe('M0.0,19.0L10.0,18.0M30.0,17.0L40.0,16.0');
    expect(linePath([null, 5, null], at, up)).toBe('M10.0,15.0');
    expect(linePath([null, null], at, up)).toBe('');
    expect(linePath([], at, up)).toBe('');
  });
});
