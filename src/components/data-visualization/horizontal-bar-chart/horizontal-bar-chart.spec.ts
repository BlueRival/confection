import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './horizontal-bar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './horizontal-bar-chart.samples.ts';

const TAGS = ['bx-horizontal-bar-chart'];

describe('horizontal-bar-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-horizontal-bar-chart with its defaults', async () => {
    const host = await mount('<bx-horizontal-bar-chart></bx-horizontal-bar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['color', 'size', 'sort'],
  classes: [
    'bx-horizontal-bar-chart__bar', 'bx-horizontal-bar-chart__bar--active', 'bx-horizontal-bar-chart__bar--s2', 'bx-horizontal-bar-chart__bar--s3',
    'bx-horizontal-bar-chart__bar--s4', 'bx-horizontal-bar-chart__bar--s5', 'bx-horizontal-bar-chart__bar--s6', 'bx-horizontal-bar-chart__bar--s7',
    'bx-horizontal-bar-chart__bar--s8',
  ],
});
