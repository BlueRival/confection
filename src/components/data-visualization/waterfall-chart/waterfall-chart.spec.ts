import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './waterfall-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './waterfall-chart.samples.ts';

describe('waterfall-chart', () => {
  it('renders bx-waterfall-chart with its defaults', async () => {
    const host = await mount('<bx-waterfall-chart></bx-waterfall-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size'],
  classes: ['bx-waterfall-chart__bar--active',
  ],
});
