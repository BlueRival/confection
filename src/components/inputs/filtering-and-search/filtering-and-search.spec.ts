import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './filtering-and-search.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './filtering-and-search.samples.ts';

describe('filtering-and-search', () => {
  it('renders bx-filtering-and-search with its defaults', async () => {
    const host = await mount('<bx-filtering-and-search></bx-filtering-and-search>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['q', 'searchLabel', 'searchPlaceholder'],
  classes: ['bx-filtering-and-search__filter'],
});
