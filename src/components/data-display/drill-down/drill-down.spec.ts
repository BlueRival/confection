import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './drill-down.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './drill-down.samples.ts';

const TAGS = ['bx-drill-down'];

describe('drill-down', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-drill-down with its defaults', async () => {
    const host = await mount('<bx-drill-down></bx-drill-down>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['filterLabel', 'level'],
  classes: ['bx-drill-down__item', 'bx-drill-down__link'],
});
