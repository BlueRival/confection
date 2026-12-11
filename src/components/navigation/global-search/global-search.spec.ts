import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './global-search.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './global-search.samples.ts';

const TAGS = ['bx-global-search'];

describe('global-search', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-global-search with its defaults', async () => {
    const host = await mount('<bx-global-search></bx-global-search>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
