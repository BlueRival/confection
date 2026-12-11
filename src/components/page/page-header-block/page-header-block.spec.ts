import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './page-header-block.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './page-header-block.samples.ts';

const TAGS = ['bx-page-header-block'];

describe('page-header-block', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-page-header-block with its defaults', async () => {
    const host = await mount('<bx-page-header-block></bx-page-header-block>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
