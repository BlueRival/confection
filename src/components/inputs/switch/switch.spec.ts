import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './switch.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './switch.samples.ts';

const TAGS = ['bx-switch'];

describe('switch', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-switch with its defaults', async () => {
    const host = await mount('<bx-switch></bx-switch>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['checked', 'name', 'optional', 'required', 'value'],
});
