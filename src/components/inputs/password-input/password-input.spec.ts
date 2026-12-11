import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './password-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './password-input.samples.ts';

const TAGS = ['bx-password-input'];

describe('password-input', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-password-input with its defaults', async () => {
    const host = await mount('<bx-password-input></bx-password-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['optional', 'value'],
});
