import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './scatter-plot.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './scatter-plot.samples.ts';

const TAGS = ['bx-scatter-plot'];

describe('scatter-plot', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-scatter-plot with its defaults', async () => {
    const host = await mount('<bx-scatter-plot></bx-scatter-plot>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['annotation', 'reference-line', 'tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'size'],
  classes: [
    'bx-scatter-plot', 'bx-scatter-plot__active', 'bx-scatter-plot__annotations', 'bx-scatter-plot__axis-title', 'bx-scatter-plot__mark',
    'bx-scatter-plot__mark--other', 'bx-scatter-plot__mark--s2', 'bx-scatter-plot__mark--s3', 'bx-scatter-plot__mark--s4',
    'bx-scatter-plot__mark--s5', 'bx-scatter-plot__mark--s6', 'bx-scatter-plot__mark--s7', 'bx-scatter-plot__mark--s8',
  ],
});
