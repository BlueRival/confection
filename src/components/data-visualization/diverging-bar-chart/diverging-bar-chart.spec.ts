import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './diverging-bar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, indexesOf, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './diverging-bar-chart.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { boxesOf } from '../../../../spec-support/mark-box.ts';
import { drawn } from '../../../../spec-support/drawn.ts';
import { leftBarPath } from './diverging-bar-chart.helpers.ts';

describe('diverging-bar-chart', () => {
  it('renders cf-diverging-bar-chart with its defaults', async () => {
    const host = await mount('<cf-diverging-bar-chart></cf-diverging-bar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('diverging-bar-chart by a person', () => {
  const DATA = [
    { label: 'One', value: 10 },
    { label: 'Two', value: 0 },
    { label: 'Three', value: -5 },
    { label: 'Four', value: null },
  ];

  it('reads the bars from the largest down, with a zero, a negative and a missing value, and tells the page once for each move', async () => {
    const host = await mountElement('cf-diverging-bar-chart', { data: DATA, format: 'number' });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft']);
    expect(texts).toEqual(['One, increase: +10', 'Two, no change: 0', 'Four, no change: No data', 'Three, decrease: -5', 'Four, no change: No data']);
    expect(indexesOf(told)).toEqual([0, 1, 2, 3, 2]);
  });

  it('draws a bar twice as long for twice the value, a negative bar on the other side of the same axis, and none for zero', async () => {
    const root = await drawn(
      'cf-diverging-bar-chart',
      {
        data: [
          { label: 'Big', value: 10 },
          { label: 'Half', value: 5 },
          { label: 'Zero', value: 0 },
          { label: 'Down', value: -5 },
        ],
        format: 'number',
      },
      [600, 300],
    );
    const [big, half, down] = boxesOf(root, '.cf-diverging-bar-chart__bar');
    expect(big?.width).toBeCloseTo(2 * (half?.width ?? 0), 3);
    expect(down?.width).toBeCloseTo(half?.width ?? 0, 3);
    expect(half?.x0).toBeCloseTo(down?.x1 ?? 0, 3);
    expect(boxesOf(root, '.cf-diverging-bar-chart__bar')).toHaveLength(3);
  });
});

describe('the bar of diverging-bar-chart that grows to the left', () => {
  it('has a rounded end on the left, and no path at all when it has no width', () => {
    expect(leftBarPath(50, 10, 20, 10)).toBe('M50,10H34Q30,10 30,14V16Q30,20 34,20H50Z');
    expect(leftBarPath(50, 10, 0, 10)).toBe('');
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['sort'],
  classes: ['cf-diverging-bar-chart__bar--active'],
});
