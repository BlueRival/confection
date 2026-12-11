import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './list-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './list-page.samples.ts';

const TAGS = ['bx-list-page'];

describe('list-page', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-list-page with its defaults', async () => {
    const host = await mount('<bx-list-page></bx-list-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['actions'],
  settings: ['eyebrow', 'heading', 'total'],
  classes: ['bx-list-page__actions', 'bx-list-page__count', 'bx-list-page__filter', 'bx-list-page__filter--search'],
});
