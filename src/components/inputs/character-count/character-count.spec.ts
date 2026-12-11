import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './character-count.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './character-count.samples.ts';

const TAGS = ['bx-character-count'];

describe('character-count', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-character-count with its defaults', async () => {
    const host = await mount('<bx-character-count></bx-character-count>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['for'],
  classes: ['bx-character-count--over'],
});
