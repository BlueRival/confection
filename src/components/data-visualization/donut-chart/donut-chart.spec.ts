import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './donut-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './donut-chart.samples.ts';

describe('donut-chart', () => {
  it('renders cf-donut-chart with its defaults', async () => {
    const host = await mount('<cf-donut-chart></cf-donut-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: ['cf-donut-chart__item--active', 'cf-donut-chart__segment--active', 'cf-donut-chart__segment--s7', 'cf-donut-chart__segment--s8',
  ],
});
