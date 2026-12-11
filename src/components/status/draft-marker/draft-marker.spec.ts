import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './draft-marker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './draft-marker.samples.ts';

const TAGS = ['bx-draft-marker'];

describe('draft-marker', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-draft-marker with its defaults', async () => {
    const host = await mount('<bx-draft-marker></bx-draft-marker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
});
