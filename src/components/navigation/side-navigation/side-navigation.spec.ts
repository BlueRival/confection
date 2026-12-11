import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './side-navigation.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './side-navigation.samples.ts';

const TAGS = ['bx-side-navigation'];

describe('side-navigation', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-side-navigation with its defaults', async () => {
    const host = await mount('<bx-side-navigation></bx-side-navigation>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
