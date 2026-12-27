import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './grouped-bar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, indexesOf, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './grouped-bar-chart.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { boxesOf } from '../../../../spec-support/mark-box.ts';
import { drawn } from '../../../../spec-support/drawn.ts';

describe('grouped-bar-chart', () => {
  it('renders cf-grouped-bar-chart with its defaults', async () => {
    const host = await mount('<cf-grouped-bar-chart></cf-grouped-bar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('grouped-bar-chart by a person', () => {
  const SERIES = [
    { key: 'a', label: 'Alpha' },
    { key: 'b', label: 'Beta' },
  ];
  const DATA = [
    { label: 'One', values: { a: 10, b: 5 } },
    { label: 'Two', values: { a: 0, b: -4 } },
    { label: 'Three', values: { a: 20 } },
  ];

  it('reads each group with its series, a zero, a negative and a missing value, and tells the page once for each move', async () => {
    const host = await mountElement('cf-grouped-bar-chart', { series: SERIES, data: DATA, format: 'number' });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft', 'End']);
    expect(texts).toEqual([
      'One: Alpha 10, Beta 5',
      'Two: Alpha 0, Beta -4',
      'Three: Alpha 20, Beta No data',
      'Two: Alpha 0, Beta -4',
      'Three: Alpha 20, Beta No data',
    ]);
    expect(indexesOf(told)).toEqual([0, 1, 2, 1, 2]);
  });

  it('draws a bar twice as tall for a value twice as large, a negative bar as tall as its size, and no bar for a zero or a missing value', async () => {
    const root = await drawn('cf-grouped-bar-chart', { series: SERIES, data: DATA, format: 'number' }, [600, 300]);
    const bars = boxesOf(root, '.cf-bar-chart__bar');
    const [a1, b1, a2, b2, a3] = bars;
    expect(a1?.height).toBeCloseTo(2 * (b1?.height ?? 0), 3);
    expect(a3?.height).toBeCloseTo(2 * (a1?.height ?? 0), 3);
    expect(b2?.height).toBeCloseTo(((b1?.height ?? 0) * 4) / 5, 3);
    expect(b2?.y0).toBeCloseTo(a1?.y1 ?? 0, 3);
    expect(a2).toBeNull();
    expect(bars).toHaveLength(5);
  });

  it('draws a reference line at its value, with a label, on an axis that reaches it', async () => {
    const references = [
      { value: 20, label: 'Goal' },
      { value: 45, label: 'Limit' },
    ];
    const root = await drawn('cf-grouped-bar-chart', { series: SERIES, data: DATA, format: 'number', references }, [600, 300]);
    expect([...root.querySelectorAll('.cf-reference-line__label')].map((one) => one.textContent)).toEqual(['Goal, 20', 'Limit, 45']);
    const [goal = 0, limit = 0] = [...root.querySelectorAll('.cf-reference-line__line')].map((line) => Number(line.getAttribute('y1')));
    expect(Math.abs(goal - (boxesOf(root, '.cf-bar-chart__bar')[4]?.y0 ?? 0))).toBeLessThanOrEqual(1);
    expect(limit).toBeGreaterThan(0);
    expect(limit).toBeLessThan(goal);
  });

  it('writes the value on the highest bar, on every bar with room when labels is all, and below a negative bar', async () => {
    const values = async (settings: object): Promise<(string | null)[]> =>
      [
        ...(await drawn('cf-grouped-bar-chart', { series: SERIES, data: DATA, format: 'number', ...settings }, [600, 300])).querySelectorAll(
          '.cf-grouped-bar-chart__value',
        ),
      ].map((text) => text.textContent);
    expect(await values({ labels: 'none' })).toEqual([]);
    expect(await values({ labels: 'auto' })).toEqual(['20']);
    expect(await values({ labels: 'all' })).toEqual(['10', '5', '0', '-4', '20']);
    const root = await drawn('cf-grouped-bar-chart', { series: SERIES, data: DATA, format: 'number', labels: 'all' }, [600, 300]);
    const below = [...root.querySelectorAll('.cf-grouped-bar-chart__value')].find((text) => /^[-\u2212]/.test(text.textContent ?? ''));
    expect(Number(below?.getAttribute('y'))).toBeGreaterThan(Math.max(...boxesOf(root, '.cf-bar-chart__bar').map((bar) => bar?.y1 ?? 0)));
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['color', 'valueLabel'],
  classes: [
    'cf-grouped-bar-chart__key',
    'cf-grouped-bar-chart__key--s2',
    'cf-grouped-bar-chart__key--s3',
    'cf-grouped-bar-chart__key--s4',
    'cf-grouped-bar-chart__key--s5',
    'cf-grouped-bar-chart__key--s6',
    'cf-grouped-bar-chart__key--s7',
    'cf-grouped-bar-chart__key--s8',
    'cf-grouped-bar-chart__tip',
    'cf-grouped-bar-chart__tip-row',
    'cf-grouped-bar-chart__tip-value',
  ],
});
