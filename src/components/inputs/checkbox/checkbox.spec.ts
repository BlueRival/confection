import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './checkbox.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './checkbox.samples.ts';

const TAGS = ['bx-checkbox'];

describe('checkbox', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-checkbox with its defaults', async () => {
    const host = await mount('<bx-checkbox></bx-checkbox>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['checked', 'indeterminate', 'name', 'value'],
});
