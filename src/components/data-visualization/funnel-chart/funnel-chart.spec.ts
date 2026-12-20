import { describe, expect, it } from 'vitest';
import './funnel-chart.tsx';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { drawn } from '../../../../spec-support/drawn.ts';
import { boxesOf } from '../../../../spec-support/mark-box.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { textsOf } from '../../../../spec-support/user.ts';
import { samples } from './funnel-chart.samples.ts';

const TAG = 'cf-funnel-chart';
const stages = (...values: SettingValue[]): Record<string, SettingValue>[] => values.map((value, i) => ({ label: `Stage ${i + 1}`, value }));

interface Bar {
  readonly middle: number;
  readonly width: number;
  readonly y: number;
  readonly height: number;
}
const barsOf = (root: ParentNode): Bar[] =>
  [...root.querySelectorAll('.cf-funnel-chart__bar')].map((bar) => {
    const [x = 0, y = 0, width = 0, height = 0] = ['x', 'y', 'width', 'height'].map((name) => Number(bar.getAttribute(name)));
    return { middle: x + width / 2, width, y, height };
  });

describe('funnel-chart', () => {
  checkReading(samples);

  it('reads each stage with its share of the first stage and of the stage before, and tells the page once for each move', async () => {
    const host = await mountElement(TAG, { data: stages(200, 100, 20) });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight']);
    expect(texts).toEqual(['Stage 1: 200', 'Stage 2: 100, 50% of the first stage', 'Stage 3: 20, 10% of the first stage, 20% of the stage before']);
    Reflect.set(host, 'color', 2);
    await rendered();
    expect(told).toEqual([
      { index: 0, label: 'Stage 1', value: 200 },
      { index: 1, label: 'Stage 2', value: 100 },
      { index: 2, label: 'Stage 3', value: 20 },
    ]);
  });

  it('draws centered bars whose widths follow the values', async () => {
    const [a, b, c] = barsOf(await drawn(TAG, { data: stages(200, 100, 20) }, [600, 300]));
    expect((a?.width ?? 0) / (b?.width ?? 0)).toBeCloseTo(2, 3);
    expect((a?.width ?? 0) / (c?.width ?? 0)).toBeCloseTo(10, 3);
    expect(b?.middle).toBeCloseTo(a?.middle ?? 0, 3);
  });

  it('joins each bar to the next with a slope from edge to edge', async () => {
    const root = await drawn(TAG, { data: stages(200, 100, 20) }, [600, 300]);
    const [a, b] = barsOf(root);
    const slopes = boxesOf(root, '.cf-funnel-chart__slope');
    expect(slopes).toHaveLength(2);
    expect(slopes[0]?.width).toBeCloseTo(a?.width ?? 0, 3);
    expect(slopes[0]?.y0).toBeCloseTo((a?.y ?? 0) + (a?.height ?? 0), 3);
    expect(slopes[0]?.y1).toBeCloseTo(b?.y ?? 0, 3);
  });

  it('keeps every bar inside the space between the names and the values when a later stage is larger than the first', async () => {
    const root = await drawn(TAG, { data: stages(100, 250) }, [600, 300]);
    const [a, b] = barsOf(root);
    expect((b?.width ?? 0) / (a?.width ?? 0)).toBeCloseTo(2.5, 3);
    const value = Number(root.querySelector('.cf-chart-axis__value')?.getAttribute('x'));
    expect((b?.middle ?? 0) + (b?.width ?? 0) / 2).toBeLessThan(value);
    expect(textsOf(root.host, '.cf-chart-axis__tick')).toEqual(['250% of first']);
  });

  it('shows a bar that can be seen for a very small value, and none for zero or less', async () => {
    const bars = barsOf(await drawn(TAG, { data: stages(1000000, 1, 0, -5) }, [600, 300]));
    expect(bars).toHaveLength(2);
    expect(bars[1]?.width).toBe(2);
  });

  it('says under 1% for a small share, and 0% only for zero', async () => {
    const root = await drawn(TAG, { data: stages(1000, 4, 0) }, [600, 300]);
    expect(textsOf(root.host, '.cf-chart-axis__tick')).toEqual(['under 1% of first', '0% of first']);
  });

  it('leaves out the bar, the slopes and the shares of a stage with no value, and says No data', async () => {
    const root = await drawn(TAG, { data: stages(100, 'many', 40) }, [600, 300]);
    expect(barsOf(root)).toHaveLength(2);
    expect(root.querySelectorAll('.cf-funnel-chart__slope')).toHaveLength(0);
    expect(textsOf(root.host, '.cf-chart-axis__value, .cf-chart-axis__tick')).toEqual(['100', 'No data', '40', '40% of first']);
  });

  it('gives no share when the first stage is zero or has no value', async () => {
    for (const first of [0, null]) {
      const root = await drawn(TAG, { data: stages(first, 40) }, [600, 300]);
      expect(textsOf(root.host, '.cf-chart-axis__tick')).toEqual([]);
      expect(root.innerHTML).not.toMatch(/NaN|Infinity/);
    }
  });

  it('shows the shares in the tooltip, and the value and both shares in the table', async () => {
    const host = await mountElement(TAG, { data: stages(200, 100, 20), categoryLabel: 'Step', valueLabel: 'People' });
    await readKeys(host, ['End']);
    expect(textsOf(host, '[part="tooltip"] span')).toEqual(['20', 'Stage 3', '10% of the first stage, 20% of the stage before']);
    expect(textsOf(host, 'th, td')).toEqual([
      'Step',
      'People',
      'Share of the first stage',
      'Share of the stage before',
      'Stage 1',
      '200',
      '',
      '',
      'Stage 2',
      '100',
      '50%',
      '50%',
      'Stage 3',
      '20',
      '10%',
      '20%',
    ]);
  });
});

checkContract(import.meta.dirname, samples, { parts: ['tooltip'], classes: [3, 5, 6, 7, 8].map((n) => `cf-funnel-chart__bar--s${n}`) });
