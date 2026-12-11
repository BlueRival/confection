import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './text-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './text-input.samples.ts';

const TAGS = ['bx-text-input'];

describe('text-input', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-text-input with its defaults', async () => {
    const host = await mount('<bx-text-input></bx-text-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['optional', 'size', 'value'],
  classes: ['bx-text-input--width-20', 'bx-text-input--width-5'],
});
