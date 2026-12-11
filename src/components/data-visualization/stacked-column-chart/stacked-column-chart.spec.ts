import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './stacked-column-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './stacked-column-chart.samples.ts';

const TAGS = ['bx-stacked-column-chart'];

describe('stacked-column-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-stacked-column-chart with its defaults', async () => {
    const host = await mount('<bx-stacked-column-chart></bx-stacked-column-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['size'],
  classes: ['bx-stacked-column-chart__total'],
});
