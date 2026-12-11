import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './date-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './date-picker.samples.ts';

const TAGS = ['bx-date-picker'];

describe('date-picker', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-date-picker with its defaults', async () => {
    const host = await mount('<bx-date-picker></bx-date-picker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['min', 'timeZone', 'today'],
  classes: ['bx-date-picker--above', 'bx-date-picker--end'],
});
