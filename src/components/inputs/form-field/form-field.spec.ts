import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './form-field.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './form-field.samples.ts';

const TAGS = ['bx-form-field'];

describe('form-field', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-form-field with its defaults', async () => {
    const host = await mount('<bx-form-field></bx-form-field>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
