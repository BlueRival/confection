import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './horizontal-bar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, indexesOf, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './horizontal-bar-chart.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { boxesOf } from '../../../../spec-support/mark-box.ts';
import { drawn } from '../../../../spec-support/drawn.ts';

describe('horizontal-bar-chart', () => {
  it('renders bx-horizontal-bar-chart with its defaults', async () => {
    const host = await mount('<bx-horizontal-bar-chart></bx-horizontal-bar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('horizontal-bar-chart by a person', () => {
  const DATA = [{ label: 'One', value: 10 }, { label: 'Two', value: 0 }, { label: 'Three', value: -4 }, { label: 'Four', value: null }];

  it('reads the bars in the order of the data with sort none, a zero, a negative and a missing value, and tells the page once for each move', async () => {
    const host = await mountElement('bx-horizontal-bar-chart', { data: DATA, sort: 'none', format: 'number' });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'End']);
    expect(texts).toEqual(['One: 10', 'Two: 0', 'Three: -4', 'Four: No data', 'Four: No data']);
    expect(indexesOf(told)).toEqual([0, 1, 2, 3]);
  });

  it('draws a bar twice as long for twice the value, from one start, with no bar for zero, a negative or a missing value', async () => {
    const root = await drawn('bx-horizontal-bar-chart', { data: [{ label: 'A', value: 100 }, { label: 'B', value: 50 }, { label: 'C', value: 0 }, { label: 'D', value: -5 }], sort: 'none', format: 'number' }, [600, 300]);
    const [a, b, c, d] = boxesOf(root, '.bx-horizontal-bar-chart__bar');
    expect(a?.width).toBeCloseTo(2 * (b?.width ?? 0), 3);
    expect(a?.x0).toBe(b?.x0);
    expect([c, d]).toEqual([null, null]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size', 'sort'],
  classes: ['bx-horizontal-bar-chart__bar--active', 'bx-horizontal-bar-chart__bar--s3', 'bx-horizontal-bar-chart__bar--s5', 'bx-horizontal-bar-chart__bar--s6', 'bx-horizontal-bar-chart__bar--s7',
    'bx-horizontal-bar-chart__bar--s8',
  ],
});
