import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './restricted-access-notice.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './restricted-access-notice.samples.ts';

const TAGS = ['bx-restricted-access-notice'];

describe('restricted-access-notice', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-restricted-access-notice with its defaults', async () => {
    const host = await mount('<bx-restricted-access-notice></bx-restricted-access-notice>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['marker'],
  settings: ['variant'],
  classes: [
    'bx-restricted-access-notice--document', 'bx-restricted-access-notice__document-label', 'bx-restricted-access-notice__marker',
    'bx-restricted-access-notice__marker-icon',
  ],
});
