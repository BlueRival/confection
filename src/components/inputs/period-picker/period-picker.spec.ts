import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './period-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './period-picker.samples.ts';

const TAGS = ['bx-period-picker'];

describe('period-picker', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-period-picker with its defaults', async () => {
    const host = await mount('<bx-period-picker></bx-period-picker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['name', 'required', 'timeZone', 'value'],
});
