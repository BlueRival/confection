import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './diverging-bar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './diverging-bar-chart.samples.ts';

const TAGS = ['bx-diverging-bar-chart'];

describe('diverging-bar-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-diverging-bar-chart with its defaults', async () => {
    const host = await mount('<bx-diverging-bar-chart></bx-diverging-bar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size', 'sort'],
  classes: [
    'bx-diverging-bar-chart__bar', 'bx-diverging-bar-chart__bar--active', 'bx-diverging-bar-chart__bar--negative',
    'bx-diverging-bar-chart__bar--positive',
  ],
});
