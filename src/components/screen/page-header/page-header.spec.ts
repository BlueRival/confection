import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './page-header.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './page-header.samples.ts';

const TAGS = ['bx-page-header'];

describe('page-header', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-page-header with its defaults', async () => {
    const host = await mount('<bx-page-header></bx-page-header>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
