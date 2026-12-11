import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './confirmation-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './confirmation-page.samples.ts';

const TAGS = ['bx-confirmation-page'];

describe('confirmation-page', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-confirmation-page with its defaults', async () => {
    const host = await mount('<bx-confirmation-page></bx-confirmation-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['banner', 'footer', 'header', 'skip-link'],
  slots: ['banner', 'footer', 'header'],
});
