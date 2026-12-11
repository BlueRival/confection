import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './address-entry.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './address-entry.samples.ts';

const TAGS = ['bx-address-entry'];

describe('address-entry', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-address-entry with its defaults', async () => {
    const host = await mount('<bx-address-entry></bx-address-entry>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['errors', 'name', 'values'],
});
