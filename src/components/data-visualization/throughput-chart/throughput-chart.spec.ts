import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './throughput-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './throughput-chart.samples.ts';

describe('throughput-chart', () => {
  it('renders cf-throughput-chart with its defaults', async () => {
    const host = await mount('<cf-throughput-chart></cf-throughput-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: [
    'cf-throughput-chart__bar--active',
    'cf-throughput-chart__bar--s2',
    'cf-throughput-chart__bar--s3',
    'cf-throughput-chart__bar--s4',
    'cf-throughput-chart__bar--s5',
    'cf-throughput-chart__bar--s6',
    'cf-throughput-chart__bar--s7',
    'cf-throughput-chart__bar--s8',
    'cf-throughput-chart__dot--s3',
    'cf-throughput-chart__dot--s4',
    'cf-throughput-chart__dot--s5',
    'cf-throughput-chart__dot--s6',
    'cf-throughput-chart__dot--s7',
    'cf-throughput-chart__dot--s8',
    'cf-throughput-chart__key--bar',
    'cf-throughput-chart__key--s1',
    'cf-throughput-chart__key--s2',
    'cf-throughput-chart__key--s3',
    'cf-throughput-chart__key--s4',
    'cf-throughput-chart__key--s5',
    'cf-throughput-chart__key--s6',
    'cf-throughput-chart__key--s7',
    'cf-throughput-chart__key--s8',
    'cf-throughput-chart__line--s3',
    'cf-throughput-chart__line--s4',
    'cf-throughput-chart__line--s5',
    'cf-throughput-chart__line--s6',
    'cf-throughput-chart__line--s7',
    'cf-throughput-chart__line--s8',
    'cf-throughput-chart__tooltip-row',
  ],
});
