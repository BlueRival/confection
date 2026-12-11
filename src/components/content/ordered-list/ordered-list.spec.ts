import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './ordered-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './ordered-list.samples.ts';

const TAGS = ['bx-ordered-list'];

describe('ordered-list', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-ordered-list with its defaults', async () => {
    const host = await mount('<bx-ordered-list></bx-ordered-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-ordered-list--plain', 'bx-ordered-list__item'],
});
