import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './table.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './table.samples.ts';

const TAGS = ['bx-table'];

describe('table', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-table with its defaults', async () => {
    const host = await mount('<bx-table></bx-table>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['skeletonRows', 'subtotal'],
});
