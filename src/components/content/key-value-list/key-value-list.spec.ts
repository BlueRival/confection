import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './key-value-list-row.tsx';
import './key-value-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './key-value-list.samples.ts';

const TAGS = ['bx-key-value-list', 'bx-key-value-list-row'];

describe('key-value-list', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-key-value-list with its defaults', async () => {
    const host = await mount('<bx-key-value-list></bx-key-value-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
  settings: ['skeletonRows'],
});
