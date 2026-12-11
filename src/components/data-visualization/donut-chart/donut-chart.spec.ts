import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './donut-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './donut-chart.samples.ts';

const TAGS = ['bx-donut-chart'];

describe('donut-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-donut-chart with its defaults', async () => {
    const host = await mount('<bx-donut-chart></bx-donut-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['centerLabel', 'format', 'size'],
  classes: [
    'bx-donut-chart__center-label', 'bx-donut-chart__item--active', 'bx-donut-chart__segment', 'bx-donut-chart__segment--active',
    'bx-donut-chart__segment--other', 'bx-donut-chart__segment--s2', 'bx-donut-chart__segment--s3', 'bx-donut-chart__segment--s4',
    'bx-donut-chart__segment--s5', 'bx-donut-chart__segment--s6', 'bx-donut-chart__segment--s7', 'bx-donut-chart__segment--s8',
    'bx-donut-chart__total',
  ],
});
