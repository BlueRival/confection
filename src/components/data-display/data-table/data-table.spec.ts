import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './data-table.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './data-table.samples.ts';

const TAGS = ['bx-data-table'];

describe('data-table', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-data-table with its defaults', async () => {
    const host = await mount('<bx-data-table></bx-data-table>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'bx-data-table__cell--end', 'bx-data-table__frame--more-end', 'bx-data-table__frame--more-start', 'bx-data-table__skeleton',
    'bx-data-table__skeleton--box',
  ],
});
