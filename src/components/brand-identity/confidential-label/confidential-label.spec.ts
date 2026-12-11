import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './confidential-label.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './confidential-label.samples.ts';

const TAGS = ['bx-confidential-label'];

describe('confidential-label', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-confidential-label with its defaults', async () => {
    const host = await mount('<bx-confidential-label></bx-confidential-label>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['level'],
});
