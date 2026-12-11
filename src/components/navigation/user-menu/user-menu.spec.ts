import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './user-menu.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './user-menu.samples.ts';

const TAGS = ['bx-user-menu'];

describe('user-menu', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-user-menu with its defaults', async () => {
    const host = await mount('<bx-user-menu></bx-user-menu>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
