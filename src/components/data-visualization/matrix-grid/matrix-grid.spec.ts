import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './matrix-grid.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './matrix-grid.samples.ts';

const TAGS = ['bx-matrix-grid'];

describe('matrix-grid', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-matrix-grid with its defaults', async () => {
    const host = await mount('<bx-matrix-grid></bx-matrix-grid>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'size', 'unit'],
  classes: ['bx-matrix-grid', 'bx-matrix-grid__cell', 'bx-matrix-grid__cell--active', 'bx-matrix-grid__shape--neutral', 'bx-matrix-grid__text'],
});
