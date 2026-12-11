import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './tabs-panel.tsx';
import './tabs.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './tabs.samples.ts';

const TAGS = ['bx-tabs', 'bx-tabs-panel'];

describe('tabs', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-tabs with its defaults', async () => {
    const host = await mount('<bx-tabs></bx-tabs>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-tabs__list--fade-end', 'bx-tabs__list--fade-start', 'bx-tabs__panel', 'bx-tabs__panel--contained'],
});
