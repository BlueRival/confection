import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './avatar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './avatar.samples.ts';

const TAGS = ['bx-avatar'];

describe('avatar', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-avatar with its defaults', async () => {
    const host = await mount('<bx-avatar></bx-avatar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['size'],
  classes: ['bx-avatar__image'],
});
