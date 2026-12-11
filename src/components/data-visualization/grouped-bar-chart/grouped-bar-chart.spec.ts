import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './grouped-bar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './grouped-bar-chart.samples.ts';

const TAGS = ['bx-grouped-bar-chart'];

describe('grouped-bar-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-grouped-bar-chart with its defaults', async () => {
    const host = await mount('<bx-grouped-bar-chart></bx-grouped-bar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['color', 'labels', 'size', 'valueLabel'],
  classes: [
    'bx-grouped-bar-chart__key', 'bx-grouped-bar-chart__key--s2', 'bx-grouped-bar-chart__key--s3', 'bx-grouped-bar-chart__key--s4',
    'bx-grouped-bar-chart__key--s5', 'bx-grouped-bar-chart__key--s6', 'bx-grouped-bar-chart__key--s7', 'bx-grouped-bar-chart__key--s8',
    'bx-grouped-bar-chart__tip', 'bx-grouped-bar-chart__tip-row', 'bx-grouped-bar-chart__tip-value', 'bx-grouped-bar-chart__value',
  ],
});
