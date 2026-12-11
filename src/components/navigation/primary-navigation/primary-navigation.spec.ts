import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './primary-navigation.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './primary-navigation.samples.ts';

const TAGS = ['bx-primary-navigation'];

describe('primary-navigation', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-primary-navigation with its defaults', async () => {
    const host = await mount('<bx-primary-navigation></bx-primary-navigation>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-primary-navigation--on-brand'],
});
