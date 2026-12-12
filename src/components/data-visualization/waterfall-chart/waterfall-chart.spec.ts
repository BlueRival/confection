import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './waterfall-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './waterfall-chart.samples.ts';

describe('waterfall-chart', () => {
  it('renders bx-waterfall-chart with its defaults', async () => {
    const host = await mount('<bx-waterfall-chart></bx-waterfall-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size'],
  classes: [
    'bx-waterfall-chart__bar', 'bx-waterfall-chart__bar--active', 'bx-waterfall-chart__bar--decrease', 'bx-waterfall-chart__bar--increase',
    'bx-waterfall-chart__bar--total', 'bx-waterfall-chart__connector', 'bx-waterfall-chart__value',
  ],
});
