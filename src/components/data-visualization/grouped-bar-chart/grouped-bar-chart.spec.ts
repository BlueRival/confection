import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './grouped-bar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './grouped-bar-chart.samples.ts';

describe('grouped-bar-chart', () => {
  it('renders bx-grouped-bar-chart with its defaults', async () => {
    const host = await mount('<bx-grouped-bar-chart></bx-grouped-bar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['color', 'size', 'valueLabel'],
  classes: [
    'bx-grouped-bar-chart__key', 'bx-grouped-bar-chart__key--s2', 'bx-grouped-bar-chart__key--s3', 'bx-grouped-bar-chart__key--s4',
    'bx-grouped-bar-chart__key--s5', 'bx-grouped-bar-chart__key--s6', 'bx-grouped-bar-chart__key--s7', 'bx-grouped-bar-chart__key--s8',
    'bx-grouped-bar-chart__tip', 'bx-grouped-bar-chart__tip-row', 'bx-grouped-bar-chart__tip-value',
  ],
});
