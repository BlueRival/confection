import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './cell-grid-cell.tsx';
import './cell-grid.tsx';

const TAGS = ['bx-cell-grid', 'bx-cell-grid-cell'];

describe('cell-grid', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-cell-grid with its defaults', async () => {
    const host = await mount('<bx-cell-grid></bx-cell-grid>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});
