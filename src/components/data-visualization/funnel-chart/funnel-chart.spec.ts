import { describe, expect, it } from 'vitest';
import './funnel-chart.tsx';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { drawn } from '../../../../spec-support/drawn.ts';
import { boxesOf } from '../../../../spec-support/mark-box.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { inside, press, textsOf } from '../../../../spec-support/user.ts';
import type { Box } from '../../../shared/label-boxes.ts';
import { bendsOf } from './funnel-chart.helpers.ts';
import { samples } from './funnel-chart.samples.ts';

const TAG = 'cf-funnel-chart';
const stages = (...values: SettingValue[]): Record<string, SettingValue>[] => values.map((value, i) => ({ label: `Stage ${i + 1}`, value }));

const WIDE: [number, number] = [600, 300];
const NARROW: [number, number] = [340, 300];
const shapesOf = (root: ParentNode): Box[] => boxesOf(root, '.cf-funnel-chart__stage').filter((box) => box !== null);
const long = (box: Box | undefined): number => (box ? box.y1 - box.y0 : 0);
const wide = (box: Box | undefined): number => (box ? box.x1 - box.x0 : 0);

const shadesOf = (root: ParentNode): (string | undefined)[] =>
  [...root.querySelectorAll('.cf-funnel-chart__stage')].map((path) => path.getAttribute('class')?.split('--')[1]);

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

  it('draws columns on one line whose heights follow the values', async () => {
    const [a, b, c] = shapesOf(await drawn(TAG, { data: stages(200, 100, 20) }, WIDE));
    expect(long(a) / long(b)).toBeCloseTo(2, 3);
    expect(long(a) / long(c)).toBeCloseTo(10, 3);
    expect(b?.y1).toBeCloseTo(a?.y1 ?? 0, 3);
  });

  it('joins each column to the next with a slope, and writes the loss under it', async () => {
    const root = await drawn(TAG, { data: stages(200, 100, 20) }, WIDE);
    const [a, b] = shapesOf(root);
    const slopes = boxesOf(root, '.cf-funnel-chart__slope');
    expect(slopes).toHaveLength(2);
    expect([slopes[0]?.x0, slopes[0]?.x1]).toEqual([a?.x1, b?.x0]);
    expect(slopes[0]?.y0).toBeCloseTo(a?.y0 ?? 0, 3);
    expect(textsOf(root.host, '.cf-chart-axis__tick')).toEqual(['-50%', '50% of first', '-80%', '10% of first']);
  });

  it('draws one smooth shape around a middle line, where each stage starts at its value and ends at the next', async () => {
    const [a, b, c] = shapesOf(await drawn(TAG, { shape: 'smooth', data: stages(200, 100, 20) }, WIDE));
    expect(long(a) / long(b)).toBeCloseTo(2, 3);
    expect(long(a) / long(c)).toBeCloseTo(10, 3);
    expect((b?.y0 ?? 0) + (b?.y1 ?? 0)).toBeCloseTo((a?.y0 ?? 0) + (a?.y1 ?? 0), 3);
  });

  it('keeps the edge of a smooth stage close to a straight line, with no step in the middle', () => {
    const sizes = [200, 190, 60, 50];
    bendsOf(sizes).forEach(([c1, c2, to], i) => {
      const from = sizes[i] ?? 0;
      const own = to - from;
      // On a straight line the inner points are a third and two thirds of the way.
      expect(Math.abs(c1 - from - own / 3)).toBeLessThanOrEqual(Math.abs(own) / 3);
      expect(c1).toBeLessThanOrEqual(from);
      expect(c2).toBeGreaterThanOrEqual(to);
    });
    expect(bendsOf([100, 75, 50])[0]).toEqual([expect.closeTo(91.667, 2), expect.closeTo(83.333, 2), 75]);
  });

  it('stands the stages under each other in a narrow container', async () => {
    for (const shape of ['columns', 'smooth']) {
      const [a, b] = shapesOf(await drawn(TAG, { shape, data: stages(200, 100, 20, 10) }, NARROW));
      expect(wide(a) / wide(b)).toBeCloseTo(2, 3);
      expect(b?.y0).toBeGreaterThan(a?.y1 ?? 0);
    }
  });

  it('places the tooltip at the stage that is read, in both shapes and both directions', async () => {
    for (const shape of ['columns', 'smooth']) {
      for (const size of [WIDE, NARROW]) {
        const root = await drawn(TAG, { shape, data: stages(200, 100, 20, 10) }, size);
        await press(inside(root.host, '[part="plot"]'), ['ArrowRight', 'ArrowRight']);
        expect(textsOf(root.host, '[part="tooltip"] span')).toEqual(['100', 'Stage 2', '50% of the first stage']);
        expect(root.querySelector<HTMLElement>('[part="tooltip"]')?.style.getPropertyValue('inset-inline-start')).toMatch(/^[\d.]+px$/);
      }
    }
  });

  it('keeps every shape inside its room when a later stage is larger than the first, and writes the gain with a plus', async () => {
    const root = await drawn(TAG, { data: stages(100, 250) }, WIDE);
    const [a, b] = shapesOf(root);
    expect(long(b) / long(a)).toBeCloseTo(2.5, 3);
    expect(b?.y0).toBeGreaterThan(Number(root.querySelector('.cf-funnel-chart__value')?.getAttribute('y')));
    expect(textsOf(root.host, '.cf-chart-axis__tick')).toEqual(['+150%', '250% of first']);
  });

  it('draws the smooth shape in shades from the strongest to the palest, or in the color that the page gives', async () => {
    expect(shadesOf(await drawn(TAG, { shape: 'smooth', data: stages(3, 2, 1) }, WIDE))).toEqual(['9', '7', '5']);
    expect(shadesOf(await drawn(TAG, { shape: 'smooth', color: 4, data: stages(3, 2) }, WIDE))).toEqual(['s4', 's4']);
    expect(shadesOf(await drawn(TAG, { data: stages(3, 2) }, WIDE))).toEqual(['s1', 's1']);
  });

  it('shows a column that can be seen for a very small value, and none for zero or less', async () => {
    const columns = shapesOf(await drawn(TAG, { data: stages(1000000, 1, 0, -5) }, WIDE));
    expect(columns).toHaveLength(2);
    expect(long(columns[1])).toBe(3);
  });

  it('says under 1% for a small share, and 0% only for zero', async () => {
    const root = await drawn(TAG, { data: stages(1000, 4, 0) }, WIDE);
    expect(textsOf(root.host, '.cf-chart-axis__tick')).toEqual(['-100%', 'under 1% of first', '-100%', '0% of first']);
  });

  it('leaves out the shape, the slopes and the shares of a stage with no value, and says No data', async () => {
    const root = await drawn(TAG, { data: stages(100, 'many', 40) }, WIDE);
    expect(shapesOf(root)).toHaveLength(2);
    expect(root.querySelectorAll('.cf-funnel-chart__slope')).toHaveLength(0);
    expect(textsOf(root.host, '.cf-funnel-chart__value, .cf-chart-axis__tick')).toEqual(['100', 'No data', '40', '40% of first']);
  });

  it('gives no share when the first stage is zero or has no value', async () => {
    for (const first of [0, null]) {
      const root = await drawn(TAG, { data: stages(first, 40) }, WIDE);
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

checkContract(import.meta.dirname, samples, { parts: ['tooltip'], settings: ['color'], classes: ['cf-funnel-chart__name--active'] });
