import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './spinner.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './spinner.samples.ts';

const TAGS = ['bx-spinner'];

describe('spinner', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-spinner with its defaults', async () => {
    const host = await mount('<bx-spinner></bx-spinner>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['size'],
});
