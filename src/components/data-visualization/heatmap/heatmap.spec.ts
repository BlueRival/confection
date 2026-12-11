import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './heatmap.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './heatmap.samples.ts';

const TAGS = ['bx-heatmap'];

describe('heatmap', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-heatmap with its defaults', async () => {
    const host = await mount('<bx-heatmap></bx-heatmap>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'scale', 'size'],
  classes: [
    'bx-heatmap', 'bx-heatmap__cell--active', 'bx-heatmap__cell--empty', 'bx-heatmap__none', 'bx-heatmap__value', 'bx-heatmap__value--high',
    'bx-heatmap__value--mid',
  ],
});
