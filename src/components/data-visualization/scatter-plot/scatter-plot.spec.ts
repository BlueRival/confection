import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './scatter-plot.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './scatter-plot.samples.ts';

describe('scatter-plot', () => {
  it('renders bx-scatter-plot with its defaults', async () => {
    const host = await mount('<bx-scatter-plot></bx-scatter-plot>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'size'],
  classes: [
    'bx-scatter-plot', 'bx-scatter-plot__active', 'bx-scatter-plot__mark--s4',
    'bx-scatter-plot__mark--s5', 'bx-scatter-plot__mark--s6', 'bx-scatter-plot__mark--s7', 'bx-scatter-plot__mark--s8',
  ],
});
