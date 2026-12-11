import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './fieldset.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './fieldset.samples.ts';

const TAGS = ['bx-fieldset'];

describe('fieldset', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-fieldset with its defaults', async () => {
    const host = await mount('<bx-fieldset></bx-fieldset>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['headingLevel', 'size'],
});
