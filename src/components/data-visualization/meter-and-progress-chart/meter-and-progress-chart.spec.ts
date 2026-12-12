import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './meter-and-progress-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './meter-and-progress-chart.samples.ts';

describe('meter-and-progress-chart', () => {
  it('renders bx-meter-and-progress-chart with its defaults', async () => {
    const host = await mount('<bx-meter-and-progress-chart></bx-meter-and-progress-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size'],
  classes: ['bx-meter-and-progress-chart__fill--active', 'bx-meter-and-progress-chart__fill--s4', 'bx-meter-and-progress-chart__fill--s5',
    'bx-meter-and-progress-chart__fill--s6', 'bx-meter-and-progress-chart__fill--s7', 'bx-meter-and-progress-chart__fill--s8',
    'bx-meter-and-progress-chart__track--s4', 'bx-meter-and-progress-chart__track--s5', 'bx-meter-and-progress-chart__track--s6',
    'bx-meter-and-progress-chart__track--s7', 'bx-meter-and-progress-chart__track--s8',
  ],
});
