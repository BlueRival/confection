import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './area-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, indexesOf, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './area-chart.samples.ts';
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
  const SERIES = [
    { key: 'spend', label: 'Storefront' },
    { key: 'extra', label: 'Ignored' },
  ];
  const DATA = [
    { date: '2026-10-01', values: { spend: 10, extra: 1 } },
    { date: '2026-10-02', values: { spend: 0, extra: 2 } },
    { date: '2026-10-03', values: { extra: 3 } },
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

  it('keeps only the first series, in the table of the data and as an area', async () => {
    const host = await mountElement('cf-area-chart', { series: SERIES, data: DATA, format: 'number' });
    expect(textsOf(host, 'thead th')).toEqual(['Date', 'Storefront']);
    expect(textsOf(host, 'tbody tr').map((row) => row.replace(/^.*2026/, ''))).toEqual(['10', '0', 'No data']);
    expect(Reflect.get(host, 'area')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['area', 'hideLegend'],
});
