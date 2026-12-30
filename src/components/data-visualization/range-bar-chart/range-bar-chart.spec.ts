import { describe, expect, it } from 'vitest';
import './range-bar-chart.tsx';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { drawn } from '../../../../spec-support/drawn.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { textsOf } from '../../../../spec-support/user.ts';
import { samples } from './range-bar-chart.samples.ts';

const TAG = 'cf-range-bar-chart';

type Bar = Readonly<Record<'x' | 'width', number>>;
const barsOf = (root: ParentNode): Bar[] =>
  [...root.querySelectorAll('.cf-range-bar-chart__bar')].map((bar) => ({
    x: Number(bar.getAttribute('x')),
    width: Number(bar.getAttribute('width')),
  }));
const valuesOf = (root: ParentNode): string[] => [...root.querySelectorAll('.cf-chart-axis__value')].map((text) => text.textContent);

describe('range-bar-chart', () => {
  checkReading(samples);

  it('reads both ends of each range, and tells the page the row and its ends once for each move', async () => {
    const host = await mountElement(TAG, {
      data: [
        { label: 'One', values: { low: 12, high: 48 } },
        { label: 'Two', values: { low: -5, high: 3 } },
        { label: 'Three', values: { low: 7 } },
      ],
      format: 'percent',
    });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'End']);
    expect(texts).toEqual(['One: 12% to 48%', 'Two: -5% to 3%', 'Three: No data', 'Three: No data']);
    expect(told).toEqual([
      { index: 0, label: 'One', values: { low: 12, high: 48 } },
      { index: 1, label: 'Two', values: { low: -5, high: 3 } },
      { index: 2, label: 'Three', values: { low: null, high: null } },
    ]);
    Reflect.set(host, 'color', 2);
    await rendered();
    expect(told).toHaveLength(3);
  });

  it('draws each bar from its low to its high value on one scale, with the value at each end', async () => {
    const root = await drawn(
      TAG,
      {
        data: [
          { label: 'A', values: { low: 100, high: 200 } },
          { label: 'B', values: { low: 150, high: 200 } },
          { label: 'C', values: { low: 100, high: 150 } },
        ],
      },
      [600, 300],
    );
    const [a, b, c] = barsOf(root);
    expect(a?.width).toBeCloseTo(2 * (b?.width ?? 0), 3);
    expect(c?.x).toBeCloseTo(a?.x ?? 0, 3);
    expect(b?.x).toBeCloseTo((c?.x ?? 0) + (c?.width ?? 0), 3);
    expect(valuesOf(root)).toEqual(['100', '200', '150', '200', '100', '150']);
  });

  it('starts its axis near the lowest value, not at zero', async () => {
    const root = await drawn(TAG, { data: [{ label: 'A', values: { low: 900, high: 1000 } }] }, [600, 300]);
    expect(root.querySelector('.cf-chart-axis__tick')?.textContent).toBe('900');
  });

  it('draws a range given the wrong way around, from its lower value', async () => {
    const root = await drawn(
      TAG,
      {
        data: [
          { label: 'A', values: { low: 200, high: 100 } },
          { label: 'B', values: { low: 100, high: 200 } },
        ],
      },
      [600, 300],
    );
    const [a, b] = barsOf(root);
    expect(a).toEqual(b);
    expect(valuesOf(root)).toEqual(['100', '200', '100', '200']);
  });

  it('draws a thin bar that can be seen when both ends are the same', async () => {
    const root = await drawn(
      TAG,
      {
        data: [
          { label: 'A', values: { low: 5, high: 5 } },
          { label: 'B', values: { low: 0, high: 10 } },
        ],
      },
      [600, 300],
    );
    const [a, b] = barsOf(root);
    expect(a?.width).toBe(4);
    expect((a?.x ?? 0) + 2).toBeCloseTo((b?.x ?? 0) + (b?.width ?? 0) / 2, 3);
  });

  it('says No data in place of a bar when an end is missing or is not a number, also when no row has a range', async () => {
    const data = [
      { label: 'A', values: { low: null, high: 5 } },
      { label: 'B', values: { low: 'low', high: 5 } },
      { label: 'C', values: { low: 1, high: Number.POSITIVE_INFINITY } },
    ];
    const root = await drawn(TAG, { data }, [600, 300]);
    expect(barsOf(root)).toEqual([]);
    expect(valuesOf(root)).toEqual(['No data', 'No data', 'No data']);
    expect(root.innerHTML).not.toMatch(/NaN|Infinity/);
  });

  it('lists the low and the high value of every row in the table, under the names the page gives', async () => {
    const host = await mountElement(TAG, {
      data: [{ label: 'A', values: { low: 9, high: 2 } }, { label: 'B' }],
      categoryLabel: 'Role',
      lowLabel: 'Least',
      highLabel: 'Most',
    });
    expect(textsOf(host, 'th, td')).toEqual(['Role', 'Least', 'Most', 'A', '2', '9', 'B', 'No data', 'No data']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: [
    'cf-range-bar-chart__bar--active',
    'cf-range-bar-chart__bar--s3',
    'cf-range-bar-chart__bar--s5',
    'cf-range-bar-chart__bar--s6',
    'cf-range-bar-chart__bar--s7',
    'cf-range-bar-chart__bar--s8',
  ],
});
