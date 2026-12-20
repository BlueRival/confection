// The bars of a mini bar chart as read from the data.
import { describe, expect, it } from 'vitest';
import { MAX_BARS, barsOf } from './mini-bars.helpers.ts';

describe('the bars of the data', () => {
  it('take a number, a gap, or a labeled value, and fill what is missing', () => {
    expect(barsOf([5, null, { label: 'Mon', value: 0 }, { value: 3 }, { label: 'Tue' }, {}])).toEqual([
      { label: '', value: 5 },
      { label: '', value: null },
      { label: 'Mon', value: 0 },
      { label: '', value: 3 },
      { label: 'Tue', value: null },
      { label: '', value: null },
    ]);
  });

  it('give no bars for no data', () => {
    expect(barsOf(undefined)).toEqual([]);
    expect(barsOf(null)).toEqual([]);
    expect(barsOf([])).toEqual([]);
  });

  it('keep the newest bars when there are more than can be read', () => {
    const data = Array.from({ length: MAX_BARS + 3 }, (_, i) => i);
    const bars = barsOf(data);
    expect(bars).toHaveLength(MAX_BARS);
    expect(bars[0]?.value).toBe(3);
    expect(bars.at(-1)?.value).toBe(MAX_BARS + 2);
  });
});
