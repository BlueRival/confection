import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './line-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './line-chart.samples.ts';

const TAGS = ['bx-line-chart'];

describe('line-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-line-chart with its defaults', async () => {
    const host = await mount('<bx-line-chart></bx-line-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['area', 'max', 'min', 'size'],
  classes: [
    'bx-line-chart__area', 'bx-line-chart__area--s2', 'bx-line-chart__area--s3', 'bx-line-chart__area--s4', 'bx-line-chart__area--s5',
    'bx-line-chart__area--s6', 'bx-line-chart__area--s7', 'bx-line-chart__area--s8', 'bx-line-chart__crosshair', 'bx-line-chart__dot',
    'bx-line-chart__dot--s2', 'bx-line-chart__dot--s3', 'bx-line-chart__dot--s4', 'bx-line-chart__dot--s5', 'bx-line-chart__dot--s6',
    'bx-line-chart__dot--s7', 'bx-line-chart__dot--s8', 'bx-line-chart__key--s1', 'bx-line-chart__key--s2', 'bx-line-chart__key--s3',
    'bx-line-chart__key--s4', 'bx-line-chart__key--s5', 'bx-line-chart__key--s6', 'bx-line-chart__key--s7', 'bx-line-chart__key--s8',
    'bx-line-chart__line', 'bx-line-chart__line--s2', 'bx-line-chart__line--s3', 'bx-line-chart__line--s4', 'bx-line-chart__line--s5',
    'bx-line-chart__line--s6', 'bx-line-chart__line--s7', 'bx-line-chart__line--s8', 'bx-line-chart__ring', 'bx-line-chart__tooltip-row',
  ],
});
