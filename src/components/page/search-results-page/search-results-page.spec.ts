import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './search-result.tsx';
import './search-results-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './search-results-page.samples.ts';

describe('search-results-page', () => {
  it('renders bx-search-results-page with its defaults', async () => {
    const host = await mount('<bx-search-results-page></bx-search-results-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  settings: ['eyebrow', 'filterLabel', 'heading', 'noResultsHeading', 'noResultsText', 'query', 'selectLabel', 'type'],
  classes: ['bx-search-results-page__filters-legend'],
});
