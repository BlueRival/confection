import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './bubble-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './bubble-chart.samples.ts';

describe('bubble-chart', () => {
  it('renders cf-bubble-chart with its defaults', async () => {
    const host = await mount('<cf-bubble-chart></cf-bubble-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText'],
  classes: [
    'cf-bubble-chart__bubble--other',
    'cf-bubble-chart__bubble--s4',
    'cf-bubble-chart__bubble--s5',
    'cf-bubble-chart__bubble--s6',
    'cf-bubble-chart__bubble--s7',
    'cf-bubble-chart__bubble--s8',
  ],
});
