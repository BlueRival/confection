import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './bubble-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './bubble-chart.samples.ts';

const TAGS = ['bx-bubble-chart'];

describe('bubble-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-bubble-chart with its defaults', async () => {
    const host = await mount('<bx-bubble-chart></bx-bubble-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'size', 'sizeFormat'],
  classes: [
    'bx-bubble-chart__bubble', 'bx-bubble-chart__bubble--other', 'bx-bubble-chart__bubble--s2', 'bx-bubble-chart__bubble--s3',
    'bx-bubble-chart__bubble--s4', 'bx-bubble-chart__bubble--s5', 'bx-bubble-chart__bubble--s6', 'bx-bubble-chart__bubble--s7',
    'bx-bubble-chart__bubble--s8',
  ],
});
