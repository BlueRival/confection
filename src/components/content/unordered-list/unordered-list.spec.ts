import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './unordered-list.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './unordered-list.samples.ts';

const TAGS = ['bx-unordered-list'];

describe('unordered-list', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-unordered-list with its defaults', async () => {
    const host = await mount('<bx-unordered-list></bx-unordered-list>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-unordered-list--spaced', 'bx-unordered-list__item'],
});
