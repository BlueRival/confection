import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './combo-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './combo-chart.samples.ts';

describe('combo-chart', () => {
  it('renders bx-combo-chart with its defaults', async () => {
    const host = await mount('<bx-combo-chart></bx-combo-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size'],
  classes: ['bx-combo-chart__bar--active', 'bx-combo-chart__bar--s2', 'bx-combo-chart__bar--s4',
    'bx-combo-chart__bar--s5', 'bx-combo-chart__bar--s6', 'bx-combo-chart__bar--s7', 'bx-combo-chart__bar--s8', 'bx-combo-chart__dot--s3', 'bx-combo-chart__dot--s4', 'bx-combo-chart__dot--s5', 'bx-combo-chart__dot--s6',
    'bx-combo-chart__dot--s7', 'bx-combo-chart__dot--s8', 'bx-combo-chart__key--bar', 'bx-combo-chart__key--s1', 'bx-combo-chart__key--s2',
    'bx-combo-chart__key--s3', 'bx-combo-chart__key--s4', 'bx-combo-chart__key--s5', 'bx-combo-chart__key--s6', 'bx-combo-chart__key--s7',
    'bx-combo-chart__key--s8', 'bx-combo-chart__line--s3', 'bx-combo-chart__line--s4',
    'bx-combo-chart__line--s5', 'bx-combo-chart__line--s6', 'bx-combo-chart__line--s7', 'bx-combo-chart__line--s8',
    'bx-combo-chart__tooltip-row',
  ],
});
