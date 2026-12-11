import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './language-selector.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './language-selector.samples.ts';

const TAGS = ['bx-language-selector'];

describe('language-selector', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-language-selector with its defaults', async () => {
    const host = await mount('<bx-language-selector></bx-language-selector>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['storageKey', 'value'],
});
