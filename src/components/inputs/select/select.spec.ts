import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './select.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './select.samples.ts';

const TAGS = ['bx-select'];

describe('select', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-select with its defaults', async () => {
    const host = await mount('<bx-select></bx-select>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['autocomplete', 'name', 'optional', 'size'],
  classes: ['bx-select__item--active', 'bx-select__option'],
});
