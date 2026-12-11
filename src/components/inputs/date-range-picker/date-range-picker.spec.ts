import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './date-range-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './date-range-picker.samples.ts';

const TAGS = ['bx-date-range-picker'];

describe('date-range-picker', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-date-range-picker with its defaults', async () => {
    const host = await mount('<bx-date-range-picker></bx-date-range-picker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['legend'],
  settings: ['endName', 'max', 'maxDays', 'maxMessage', 'min', 'name', 'startName', 'timeZone', 'today', 'value'],
});
