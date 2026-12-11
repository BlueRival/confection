import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import { samples } from './filter-bar.samples.ts';
import './filter-bar.tsx';

const TAGS = ['bx-filter-bar'];

describe('filter-bar', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-filter-bar with its defaults', async () => {
    const host = await mount('<bx-filter-bar></bx-filter-bar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['applied', 'clear-all', 'drawer', 'filters-button', 'tag'],
  settings: ['debounce'],
  classes: [
    'bx-filter-bar__applied', 'bx-filter-bar__filters--stacked', 'bx-filter-bar__summary', 'bx-filter-bar__tag', 'bx-filter-bar__tag-icon',
    'bx-filter-bar__tag-text',
  ],
});
