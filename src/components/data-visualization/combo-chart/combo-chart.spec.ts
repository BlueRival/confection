import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './combo-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './combo-chart.samples.ts';

const TAGS = ['bx-combo-chart'];

describe('combo-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-combo-chart with its defaults', async () => {
    const host = await mount('<bx-combo-chart></bx-combo-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size'],
  classes: [
    'bx-combo-chart__bar', 'bx-combo-chart__bar--active', 'bx-combo-chart__bar--s2', 'bx-combo-chart__bar--s3', 'bx-combo-chart__bar--s4',
    'bx-combo-chart__bar--s5', 'bx-combo-chart__bar--s6', 'bx-combo-chart__bar--s7', 'bx-combo-chart__bar--s8', 'bx-combo-chart__dot',
    'bx-combo-chart__dot--s2', 'bx-combo-chart__dot--s3', 'bx-combo-chart__dot--s4', 'bx-combo-chart__dot--s5', 'bx-combo-chart__dot--s6',
    'bx-combo-chart__dot--s7', 'bx-combo-chart__dot--s8', 'bx-combo-chart__key--bar', 'bx-combo-chart__key--s1', 'bx-combo-chart__key--s2',
    'bx-combo-chart__key--s3', 'bx-combo-chart__key--s4', 'bx-combo-chart__key--s5', 'bx-combo-chart__key--s6', 'bx-combo-chart__key--s7',
    'bx-combo-chart__key--s8', 'bx-combo-chart__line', 'bx-combo-chart__line--s2', 'bx-combo-chart__line--s3', 'bx-combo-chart__line--s4',
    'bx-combo-chart__line--s5', 'bx-combo-chart__line--s6', 'bx-combo-chart__line--s7', 'bx-combo-chart__line--s8', 'bx-combo-chart__ring',
    'bx-combo-chart__tooltip-row', 'bx-combo-chart__value',
  ],
});
