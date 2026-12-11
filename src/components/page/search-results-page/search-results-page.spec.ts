import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './search-result.tsx';
import './search-results-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './search-results-page.samples.ts';

const TAGS = ['bx-search-results-page', 'bx-search-result'];

describe('search-results-page', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-search-results-page with its defaults', async () => {
    const host = await mount('<bx-search-results-page></bx-search-results-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  settings: ['eyebrow', 'filterLabel', 'heading', 'noResultsHeading', 'noResultsText', 'query', 'selectLabel', 'type'],
  classes: ['bx-search-results-page__filters-legend'],
});
