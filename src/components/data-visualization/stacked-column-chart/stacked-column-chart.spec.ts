import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './stacked-column-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './stacked-column-chart.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { textsOf } from '../../../../spec-support/user.ts';
import { boxesOf } from '../../../../spec-support/mark-box.ts';
import { drawn } from '../../../../spec-support/drawn.ts';

describe('stacked-column-chart', () => {
  it('renders cf-stacked-column-chart with its defaults', async () => {
    const host = await mount('<cf-stacked-column-chart></cf-stacked-column-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('stacked-column-chart by a person', () => {
  const SERIES = [
    { key: 'a', label: 'Alpha' },
    { key: 'b', label: 'Beta' },
  ];
  const DATA = [
    { label: 'One', values: { a: 10, b: 5 } },
    { label: 'Two', values: { a: 0, b: 4 } },
    { label: 'Three', values: { a: 20, b: 0 } },
  ];

  it('reads each column with its parts and their total, and tells the page the total once for each move', async () => {
    const host = await mountElement('cf-stacked-column-chart', { series: SERIES, data: DATA, format: 'number' });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'Home']);
    expect(texts).toEqual([
      'One: Alpha 10, Beta 5. Total 15',
      'Two: Alpha 0, Beta 4. Total 4',
      'Three: Alpha 20, Beta 0. Total 20',
      'One: Alpha 10, Beta 5. Total 15',
    ]);
    expect(told.map((t) => Reflect.get(t as object, 'value'))).toEqual([15, 4, 20, 15]);
  });

  it('reads and tells a part with no value as "No data", in the reading and in the table, and leaves it out of the total', async () => {
    const host = await mountElement('cf-stacked-column-chart', {
      series: SERIES,
      data: [
        { label: 'One', values: { a: 20 } },
        { label: 'Two', values: { a: null, b: 0 } },
      ],
      format: 'number',
    });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight']);
    expect(texts).toEqual(['One: Alpha 20, Beta No data. Total 20', 'Two: Alpha No data, Beta 0. Total 0']);
    expect(told.map((t) => Reflect.get(t as object, 'values'))).toEqual([
      { a: 20, b: null },
      { a: null, b: 0 },
    ]);
    expect(textsOf(host, 'tbody tr')).toEqual(['One20No data20', 'TwoNo data00']);
  });

  it('draws parts in proportion to their values and a column as tall as its total', async () => {
    const root = await drawn('cf-stacked-column-chart', { series: SERIES, data: DATA, format: 'number' }, [600, 300]);
    const boxes = boxesOf(root, '.cf-stacked-bar-chart__segment');
    // A part of 0 draws no mark, so the marks are One a, One b, Two b, Three a.
    expect(boxes).toHaveLength(4);
    const [a1, b1, b2, a3] = boxes;
    // Each part is rounded to a whole pixel, so a size is within two pixels of its exact share.
    expect(Math.abs((a1?.height ?? 0) - 2 * (b1?.height ?? 0))).toBeLessThanOrEqual(2);
    expect(Math.abs((a3?.height ?? 0) - 2 * (a1?.height ?? 0))).toBeLessThanOrEqual(2);
    expect(Math.abs((b1?.y1 ?? 0) - (a1?.y0 ?? 0))).toBeLessThanOrEqual(2);
    expect(Math.abs((b2?.height ?? 0) - ((b1?.height ?? 0) * 4) / 5)).toBeLessThanOrEqual(2);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
});
