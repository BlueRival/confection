import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './stacked-area-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './stacked-area-chart.samples.ts';

describe('stacked-area-chart', () => {
  it('renders bx-stacked-area-chart with its defaults', async () => {
    const host = await mount('<bx-stacked-area-chart></bx-stacked-area-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['area', 'max', 'min', 'size'],
  classes: [
    'bx-stacked-area-chart__band', 'bx-stacked-area-chart__band--s2', 'bx-stacked-area-chart__band--s3', 'bx-stacked-area-chart__band--s4',
    'bx-stacked-area-chart__band--s5', 'bx-stacked-area-chart__band--s6', 'bx-stacked-area-chart__band--s7', 'bx-stacked-area-chart__band--s8',
    'bx-stacked-area-chart__key', 'bx-stacked-area-chart__key--s2', 'bx-stacked-area-chart__key--s3', 'bx-stacked-area-chart__key--s4',
    'bx-stacked-area-chart__key--s5', 'bx-stacked-area-chart__key--s6', 'bx-stacked-area-chart__key--s7', 'bx-stacked-area-chart__key--s8',
    'bx-stacked-area-chart__tip', 'bx-stacked-area-chart__tip-row', 'bx-stacked-area-chart__tip-row--total', 'bx-stacked-area-chart__tip-value',
  ],
});
