import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './stacked-column-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './stacked-column-chart.samples.ts';

describe('stacked-column-chart', () => {
  it('renders bx-stacked-column-chart with its defaults', async () => {
    const host = await mount('<bx-stacked-column-chart></bx-stacked-column-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size'],
});
