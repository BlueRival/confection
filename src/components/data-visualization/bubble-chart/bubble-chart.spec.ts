import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './bubble-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './bubble-chart.samples.ts';

describe('bubble-chart', () => {
  it('renders bx-bubble-chart with its defaults', async () => {
    const host = await mount('<bx-bubble-chart></bx-bubble-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'size', 'sizeFormat'],
  classes: ['bx-bubble-chart__bubble--other',
    'bx-bubble-chart__bubble--s4', 'bx-bubble-chart__bubble--s5', 'bx-bubble-chart__bubble--s6', 'bx-bubble-chart__bubble--s7',
    'bx-bubble-chart__bubble--s8',
  ],
});
