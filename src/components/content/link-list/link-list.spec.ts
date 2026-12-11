import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './link-list-item.tsx';
import './link-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './link-list.samples.ts';

const TAGS = ['bx-link-list', 'bx-link-list-item'];

describe('link-list', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-link-list with its defaults', async () => {
    const host = await mount('<bx-link-list></bx-link-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
