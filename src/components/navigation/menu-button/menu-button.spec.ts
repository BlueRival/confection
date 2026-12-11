import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './menu-button.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './menu-button.samples.ts';

const TAGS = ['bx-menu-button'];

describe('menu-button', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-menu-button with its defaults', async () => {
    const host = await mount('<bx-menu-button></bx-menu-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-menu-button__icon--open'],
});
