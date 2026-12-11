import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './time-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './time-picker.samples.ts';

const TAGS = ['bx-time-picker'];

describe('time-picker', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-time-picker with its defaults', async () => {
    const host = await mount('<bx-time-picker></bx-time-picker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['debounce', 'filterErrorText', 'loadingText', 'name', 'noResultsText', 'optional', 'step', 'valueLabel'],
});
