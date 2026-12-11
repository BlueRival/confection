import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './card-collection.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './card-collection.samples.ts';

const TAGS = ['bx-card-collection'];

describe('card-collection', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-card-collection with its defaults', async () => {
    const host = await mount('<bx-card-collection></bx-card-collection>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['emptyMessage', 'nounSingular'],
});
