// How a scatter plot groups its marks and finds the mark under a pointer.
import { describe, expect, it } from 'vitest';
import { groupFor, groupListOf, itemsOf, legendItemsOf, nearestMark } from './scatter-plot.helpers.ts';

const NAMES = { all: 'All', other: 'Other' };

describe('the groups of a scatter plot', () => {
  it('draw one group for all marks when there are no groups, and skip empty entries', () => {
    expect(groupListOf([], NAMES).map((g) => [g.key, g.label])).toEqual([['_all', 'All']]);
    expect(groupListOf([null, undefined], NAMES)[0]?.key).toBe('_all');
  });

  it('draw 3 groups with their own shapes, and fold the rest into Other', () => {
    const groups = ['a', 'b', 'c', 'd', 'e'].map((key) => ({ key, label: key.toUpperCase() }));
    const list = groupListOf(groups, NAMES);
    expect(list.map((g) => [g.key, g.shape])).toEqual([
      ['a', 'circle'],
      ['b', 'square'],
      ['c', 'triangle'],
      ['_other', 'diamond'],
    ]);
    expect(groupFor(list, 'e').key).toBe('_other');
    expect(groupFor(list, 'b').key).toBe('b');
    expect(groupFor(list, 'unknown').key).toBe('_other');
    expect(groupFor(list.slice(0, 3), 'unknown').key).toBe('a');
    expect(legendItemsOf(list).map((l) => [l.shape, l.tone])).toEqual([
      ['dot', undefined],
      ['square', undefined],
      ['triangle', undefined],
      ['diamond', 'neutral'],
    ]);
  });
});

describe('the marks of a scatter plot', () => {
  it('read numbers from the row, and keep a size only when it is a number', () => {
    const [mark] = itemsOf([{ id: 'r', x: '3', y: 4, size: '9', group: 'a' } as never]);
    expect([mark?.x, mark?.y, mark?.size, mark?.label]).toEqual([3, 4, undefined, '']);
  });

  it('find the nearest mark within reach, none beyond it, and none when there are no marks', () => {
    const marks: [number, number, number][] = [
      [0, 0, 4],
      [100, 0, 4],
    ];
    expect(nearestMark(marks, 90, 5)).toBe(1);
    expect(nearestMark(marks, 30, 0)).toBe(0);
    expect(nearestMark(marks, 50, 100)).toBe(-1);
    expect(nearestMark([], 0, 0)).toBe(-1);
    expect(nearestMark([[0, 0, 40]], 60, 0)).toBe(0);
    expect(
      nearestMark(
        [
          [0, 0, 40],
          [50, 0, 4],
        ],
        40,
        0,
      ),
    ).toBe(1);
  });
});
