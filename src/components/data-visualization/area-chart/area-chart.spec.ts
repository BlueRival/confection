import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './area-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './area-chart.samples.ts';

describe('area-chart', () => {
  it('renders bx-area-chart with its defaults', async () => {
    const host = await mount('<bx-area-chart></bx-area-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['area', 'hideLegend', 'size'],
});
