import { describe, expect, it } from 'vitest';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { samples } from './filter-bar.samples.ts';
import './filter-bar.tsx';

describe('filter-bar', () => {
  it('renders bx-filter-bar with its defaults', async () => {
    const host = await mount('<bx-filter-bar></bx-filter-bar>');
    expect(host.classList.contains('hydrated')).toBe(true);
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
