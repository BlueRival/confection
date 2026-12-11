import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './back-link.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './back-link.samples.ts';

const TAGS = ['bx-back-link'];

describe('back-link', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-back-link with its defaults', async () => {
    const host = await mount('<bx-back-link></bx-back-link>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
