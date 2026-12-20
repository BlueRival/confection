import { describe, expect, it } from 'vitest';
import { legendHeight, legendNames } from './legend-room.ts';

describe('legend-room', () => {
  it('names the items that the legend lists, or the series when it lists none, and leaves out what has no name', () => {
    const series = [{ name: 'Spend' }, { type: 'bar' }, { name: '' }, { name: 'Plan' }];
    expect(legendNames({ data: ['Plan', { name: 'Spend' }, 3] }, series)).toEqual(['Plan', 'Spend']);
    expect([legendNames({ top: 0 }, series), legendNames(undefined, series)]).toEqual([
      ['Spend', 'Plan'],
      ['Spend', 'Plan'],
    ]);
  });

  it('takes one more row, and the gap before it, when the items do not fit beside each other, and no room without items', () => {
    const room = (width: number, names = ['one', 'two']): number =>
      legendHeight({ names, width, measure: () => 70, markWidth: 25, gap: 10, lineHeight: 14 });
    expect([room(220), room(219), room(220, [])]).toEqual([24, 48, 0]);
  });
});
