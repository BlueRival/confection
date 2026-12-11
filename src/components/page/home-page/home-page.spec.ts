import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './home-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './home-page.samples.ts';

const TAGS = ['bx-home-page'];

describe('home-page', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-home-page with its defaults', async () => {
    const host = await mount('<bx-home-page></bx-home-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
