import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './page-footer-block.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './page-footer-block.samples.ts';

const TAGS = ['bx-page-footer-block'];

describe('page-footer-block', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-page-footer-block with its defaults', async () => {
    const host = await mount('<bx-page-footer-block></bx-page-footer-block>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['account'],
});
