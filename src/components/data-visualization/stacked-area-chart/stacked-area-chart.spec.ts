import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './stacked-area-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, indexesOf, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './stacked-area-chart.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { drawn } from '../../../../spec-support/drawn.ts';
import { textsOf } from '../../../../spec-support/user.ts';

describe('stacked-area-chart', () => {
  it('renders cf-stacked-area-chart with its defaults', async () => {
    const host = await mount('<cf-stacked-area-chart></cf-stacked-area-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('stacked-area-chart by a person', () => {
  const SERIES = [
    { key: 'a', label: 'Alpha' },
    { key: 'b', label: 'Beta' },
  ];
  const DATA = [
    { date: '2026-10-01', values: { a: 10, b: 5 } },
    { date: '2026-10-02', values: { a: 0, b: 4 } },
    { date: '2026-10-03', values: { a: 20 } },
  ];

  it('reads each date with both series and their total, a zero as 0 and a missing value as "No data", and tells the page once for each move', async () => {
    const host = await mountElement('cf-stacked-area-chart', { series: SERIES, data: DATA, format: 'number' });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'Home', 'End']);
    expect(texts).toEqual([
      'October 1, 2026: Alpha 10, Beta 5. Total 15',
      'October 2, 2026: Alpha 0, Beta 4. Total 4',
      'October 3, 2026: Alpha 20, Beta No data. Total 20',
      'October 1, 2026: Alpha 10, Beta 5. Total 15',
      'October 3, 2026: Alpha 20, Beta No data. Total 20',
    ]);
    expect(indexesOf(told)).toEqual([0, 1, 2, 0, 2]);
  });

  it('draws every reference line, on an axis that reaches it', async () => {
    const settings = {
      series: SERIES,
      data: DATA,
      format: 'number',
      reference: { value: 15, label: 'Goal' },
      references: [{ value: 40, label: 'Limit' }],
    };
    const root = await drawn('cf-stacked-area-chart', settings, [600, 300]);
    expect([...root.querySelectorAll('.cf-reference-line__label')].map((one) => one.textContent)).toEqual(['Goal, 15', 'Limit, 40']);
    const [goal = 0, limit = 0] = [...root.querySelectorAll('.cf-reference-line__line')].map((line) => Number(line.getAttribute('y1')));
    expect(limit).toBeGreaterThan(0);
    expect(limit).toBeLessThan(goal);
  });

  it('writes a total column in the table that adds the series of each date', async () => {
    const host = await mountElement('cf-stacked-area-chart', { series: SERIES, data: DATA, format: 'number' });
    expect(textsOf(host, 'thead th')).toEqual(['Date', 'Alpha', 'Beta', 'Total']);
    expect(textsOf(host, 'tbody tr').map((row) => row.replace(/^.*2026/, ''))).toEqual(['10515', '044', '20No data20']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['area', 'max', 'min'],
  classes: [
    'cf-stacked-area-chart__band--s5',
    'cf-stacked-area-chart__band--s6',
    'cf-stacked-area-chart__band--s7',
    'cf-stacked-area-chart__band--s8',
    'cf-stacked-area-chart__key',
    'cf-stacked-area-chart__key--s2',
    'cf-stacked-area-chart__key--s3',
    'cf-stacked-area-chart__key--s4',
    'cf-stacked-area-chart__key--s5',
    'cf-stacked-area-chart__key--s6',
    'cf-stacked-area-chart__key--s7',
    'cf-stacked-area-chart__key--s8',
    'cf-stacked-area-chart__tip',
    'cf-stacked-area-chart__tip-row',
    'cf-stacked-area-chart__tip-row--total',
    'cf-stacked-area-chart__tip-value',
  ],
});
