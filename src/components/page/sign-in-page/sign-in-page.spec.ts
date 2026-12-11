import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './sign-in-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './sign-in-page.samples.ts';

const TAGS = ['bx-sign-in-page'];

describe('sign-in-page', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-sign-in-page with its defaults', async () => {
    const host = await mount('<bx-sign-in-page></bx-sign-in-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['skip-link'],
  settings: ['redirectingText', 'skipLabel'],
});
