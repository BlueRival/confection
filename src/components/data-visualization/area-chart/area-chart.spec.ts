import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './area-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, indexesOf, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './area-chart.samples.ts';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { textsOf } from '../../../../spec-support/user.ts';

describe('area-chart', () => {
  it('renders cf-area-chart with its defaults', async () => {
    const host = await mount('<cf-area-chart></cf-area-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('area-chart by a person', () => {
  const SERIES = [{ key: 'spend', label: 'Storefront' }];
  const DATA = [
    { label: '2026-10-01', values: { spend: 10 } },
    { label: '2026-10-02', values: { spend: 0 } },
    { label: '2026-10-03', values: {} },
  ];

  it('reads each date with its name and number, a zero as 0 and a missing value as "No data", and tells the page once for each move', async () => {
    const host = await mountElement('cf-area-chart', { series: SERIES, data: DATA, format: 'number' });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft', 'Home', 'Home']);
    expect(texts).toEqual([
      'October 1, 2026: Storefront 10',
      'October 2, 2026: Storefront 0',
      'October 3, 2026: Storefront No data',
      'October 2, 2026: Storefront 0',
      'October 1, 2026: Storefront 10',
      'October 1, 2026: Storefront 10',
    ]);
    expect(indexesOf(told)).toEqual([0, 1, 2, 1, 0]);
  });

  it('fills the area under its line down to zero, with no legend and no total', async () => {
    const root = await drawChart('cf-area-chart', { series: SERIES, data: DATA, format: 'number' });
    expect(root.querySelectorAll('.cf-area-chart__band')).toHaveLength(1);
    expect(root.querySelector('.cf-legend')).toBeNull();
    expect([...root.querySelectorAll('thead th')].map((cell) => cell.textContent)).toEqual(['Date', 'Storefront']);
  });
});

const topOf = (line: Element): number => Math.min(...(line.getAttribute('d')?.match(/(?<=,)[\d.]+/gu) ?? []).map(Number));

describe('an area chart of several series', () => {
  const SERIES = [
    { key: 'a', label: 'Alpha' },
    { key: 'b', label: 'Beta' },
  ];
  const DATA = [
    { label: '2026-10-01', values: { a: 10, b: 5 } },
    { label: '2026-10-02', values: { a: 0, b: 4 } },
    { label: '2026-10-03', values: { a: 20 } },
  ];

  it('reads each date with both series and their total, a zero as 0 and a missing value as "No data", and tells the page once for each move', async () => {
    const host = await mountElement('cf-area-chart', { series: SERIES, data: DATA, format: 'number' });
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
      references: [
        { value: 15, label: 'Goal' },
        { value: 40, label: 'Limit' },
      ],
    };
    const root = await drawChart('cf-area-chart', settings);
    expect([...root.querySelectorAll('.cf-reference-line__label')].map((one) => one.textContent)).toEqual(['Goal, 15', 'Limit, 40']);
    const [goal = 0, limit = 0] = [...root.querySelectorAll('.cf-reference-line__line')].map((line) => Number(line.getAttribute('y1')));
    expect(limit).toBeGreaterThan(0);
    expect(limit).toBeLessThan(goal);
  });

  it('ends its value axis at max when it is set, and draws a total above it at the edge', async () => {
    const root = await drawChart('cf-area-chart', { series: SERIES, data: DATA, max: 10 });
    const [low, high] = [...root.querySelectorAll('.cf-line-chart__line')].map(topOf);
    expect(low).toBeGreaterThan(0);
    expect(high).toBe(low);
  });

  it('writes a total column in the table that adds the series of each date', async () => {
    const host = await mountElement('cf-area-chart', { series: SERIES, data: DATA, format: 'number' });
    expect(textsOf(host, 'thead th')).toEqual(['Date', 'Alpha', 'Beta', 'Total']);
    expect(textsOf(host, 'tbody tr').map((row) => row.replace(/^.*2026/, ''))).toEqual(['10515', '044', '20No data20']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['hideLegend'],
  classes: [
    'cf-area-chart__band--s5',
    'cf-area-chart__band--s6',
    'cf-area-chart__band--s7',
    'cf-area-chart__band--s8',
    'cf-area-chart__key',
    'cf-area-chart__key--s2',
    'cf-area-chart__key--s3',
    'cf-area-chart__key--s4',
    'cf-area-chart__key--s5',
    'cf-area-chart__key--s6',
    'cf-area-chart__key--s7',
    'cf-area-chart__key--s8',
    'cf-area-chart__tip',
    'cf-area-chart__tip-row',
    'cf-area-chart__tip-row--total',
    'cf-area-chart__tip-value',
  ],
});

describe('an area chart whose labels are not days', () => {
  it('writes the labels as they are, under the axis, in the tooltip and in the table', async () => {
    const data = ['Mon', 'Tue', 'Wed'].map((label, i) => ({ label, values: { a: 10 + i } }));
    const root = await drawChart('cf-area-chart', { data, series: [{ key: 'a', label: 'A' }] }, 600);
    expect([...root.querySelectorAll('.cf-chart-axis__category')].map((one) => one.textContent)).toEqual(['Mon', 'Tue', 'Wed']);
    expect([...root.querySelectorAll('table th')].map((one) => one.textContent)).toEqual(['Category', 'A', 'Mon', 'Tue', 'Wed']);
  });
});
