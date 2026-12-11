import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './form-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './form-page.samples.ts';

const TAGS = ['bx-form-page'];

describe('form-page', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-form-page with its defaults', async () => {
    const host = await mount('<bx-form-page></bx-form-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['asideHeading'],
  classes: ['bx-form-page__action', 'bx-form-page__aside-list'],
});
