import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './date-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './date-input.samples.ts';

const TAGS = ['bx-date-input'];

describe('date-input', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-date-input with its defaults', async () => {
    const host = await mount('<bx-date-input></bx-date-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['legend'],
  settings: ['max', 'min', 'name', 'required', 'value'],
});
