import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './ranked-bar-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './ranked-bar-list.samples.ts';

const TAGS = ['bx-ranked-bar-list'];

describe('ranked-bar-list', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-ranked-bar-list with its defaults', async () => {
    const host = await mount('<bx-ranked-bar-list></bx-ranked-bar-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['size'],
});
