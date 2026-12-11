import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './selectable-table.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './selectable-table.samples.ts';

const TAGS = ['bx-selectable-table'];

describe('selectable-table', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-selectable-table with its defaults', async () => {
    const host = await mount('<bx-selectable-table></bx-selectable-table>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
