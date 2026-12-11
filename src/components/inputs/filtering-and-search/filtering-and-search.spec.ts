import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './filtering-and-search.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './filtering-and-search.samples.ts';

const TAGS = ['bx-filtering-and-search'];

describe('filtering-and-search', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-filtering-and-search with its defaults', async () => {
    const host = await mount('<bx-filtering-and-search></bx-filtering-and-search>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['q', 'searchLabel', 'searchPlaceholder'],
  classes: ['bx-filtering-and-search__filter'],
});
