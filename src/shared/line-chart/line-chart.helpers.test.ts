import { describe, expect, it } from 'vitest';
import { VALUE_FONT, VALUE_GLYPH } from '../chart.helpers.ts';
import { endRoom, pathFor, pathsOf, placesOf, valueAxis } from './line-chart.helpers.ts';

const axis = (all: readonly number[], settings: { min?: number; max?: number; area?: boolean; height?: number } = {}): [number, number, number[]] => {
  const { axisLo, axisHi, ticks } = valueAxis(all, { area: false, height: 320, fmt: { format: 'number' }, ...settings });
  return [axisLo, axisHi, ticks];
};

const steps = (...labels: readonly string[]): number[] =>
  placesOf(labels.map((label) => ({ label }))).map((place, _, all) => (place - (all[0] ?? 0)) / 86400000);

describe('the places of the rows of a line chart', () => {
  it('leave a gap for a day that is missing, and are even for labels that are not days', () => {
    expect(steps('2026-10-01', '2026-10-02', '2026-10-05')).toEqual([0, 1, 4]);
    expect(steps('Mon', 'Tue', 'Fri')).toEqual([0, 1, 2]);
  });
});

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

describe('the line of a series', () => {
  it('breaks into one path for each run of values, so a missing value leaves a gap', () => {
    const dates = [{ values: { a: 1 } }, { values: { a: 2 } }, { values: { a: null } }, { values: { a: 3 } }];
    const paths = pathsOf(dates, 'a', [0, 10, 20, 30], (v) => v * 10);
    expect(paths).toEqual([
      [
        [0, 10],
        [10, 20],
      ],
      [[30, 30]],
    ]);
    expect(pathFor(paths)).toBe('M0.0,10.0L10.0,20.0M30.0,30.0');
  });
});

const label = (v: number): string => String(v);

describe('the room right of a line chart', () => {
  it('holds the widest end label and 20 px, and at least 48 px', () => {
    const last = [{ i: 3, v: 1234567 }, null, { i: 3, v: 5 }];
    expect(endRoom(last, label)).toBe(Math.ceil(7 * VALUE_FONT * VALUE_GLYPH) + 20);
    expect(endRoom([{ i: 0, v: 5 }], label)).toBe(48);
  });
});
