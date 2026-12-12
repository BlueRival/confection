import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './roadmap-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './roadmap-chart.samples.ts';

describe('roadmap-chart', () => {
  it('renders bx-roadmap-chart with its defaults', async () => {
    const host = await mount('<bx-roadmap-chart></bx-roadmap-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'size', 'unit'],
  classes: [
    'bx-roadmap-chart', 'bx-roadmap-chart__bar--active', 'bx-roadmap-chart__lane-band',
    'bx-roadmap-chart__lane-label--band', 'bx-roadmap-chart__name--outside', 'bx-roadmap-chart__status--outside',
  ],
});
