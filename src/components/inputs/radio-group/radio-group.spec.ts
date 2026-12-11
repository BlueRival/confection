import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './radio-group.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './radio-group.samples.ts';

const TAGS = ['bx-radio-group'];

describe('radio-group', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-radio-group with its defaults', async () => {
    const host = await mount('<bx-radio-group></bx-radio-group>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['legend'],
  settings: ['name', 'optional', 'value'],
});
