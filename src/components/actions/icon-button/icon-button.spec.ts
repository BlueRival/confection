import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './icon-button.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './icon-button.samples.ts';

const TAGS = ['bx-icon-button'];

describe('icon-button', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-icon-button with its defaults', async () => {
    const host = await mount('<bx-icon-button></bx-icon-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['button', 'icon'],
  settings: ['pressed', 'target'],
  classes: ['bx-icon-button__icon--lg'],
});
