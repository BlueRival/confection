import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './horizontal-bar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './horizontal-bar-chart.samples.ts';

describe('horizontal-bar-chart', () => {
  it('renders bx-horizontal-bar-chart with its defaults', async () => {
    const host = await mount('<bx-horizontal-bar-chart></bx-horizontal-bar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size', 'sort'],
  classes: ['bx-horizontal-bar-chart__bar--active', 'bx-horizontal-bar-chart__bar--s3', 'bx-horizontal-bar-chart__bar--s5', 'bx-horizontal-bar-chart__bar--s6', 'bx-horizontal-bar-chart__bar--s7',
    'bx-horizontal-bar-chart__bar--s8',
  ],
});
