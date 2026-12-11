import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './number-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './number-input.samples.ts';

const TAGS = ['bx-number-input'];

describe('number-input', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-number-input with its defaults', async () => {
    const host = await mount('<bx-number-input></bx-number-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['max', 'min', 'optional', 'size', 'value'],
});
