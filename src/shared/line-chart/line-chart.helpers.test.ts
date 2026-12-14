import { describe, expect, it } from 'vitest';
import { valueAxis } from './line-chart.helpers.ts';

const axis = (all: readonly number[], settings: { min?: number; max?: number; area?: boolean; height?: number } = {}): [number, number, number[]] => {
  const { axisLo, axisHi, ticks } = valueAxis(all, { area: false, height: 320, fmt: { format: 'number' }, ...settings });
  return [axisLo, axisHi, ticks];
};

describe('the value axis of a line chart', () => {
  it('starts at zero for an area or when the lowest value is small beside the highest, and near the lowest value otherwise', () => {
    expect([axis([10, 100])[0], axis([90, 100], { area: true })[0]]).toEqual([0, 0]);
    expect(axis([90, 100])[0]).toBeGreaterThan(80);
  });

  it('ends exactly where the page fixes it, with the clean numbers between the ends as ticks', () => {
    expect(axis([10, 100], { min: 15, max: 90 })).toEqual([15, 90, [20, 40, 60, 80]]);
  });

  it('has the two ends as its ticks when fewer than two clean numbers lie between them, because one number gives no scale', () => {
    expect(axis([11, 17], { min: 11, max: 17, height: 100 })).toEqual([11, 17, [11, 17]]);
  });

  it('has a height for values that are all the same', () => {
    const [lo, hi] = axis([5, 5]);
    expect(hi).toBeGreaterThan(lo);
  });
});
