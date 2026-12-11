import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './error-page-help-item.tsx';
import './error-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './error-page.samples.ts';

const TAGS = ['bx-error-page', 'bx-error-page-help-item'];

describe('error-page', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-error-page with its defaults', async () => {
    const host = await mount('<bx-error-page></bx-error-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['time'],
});
