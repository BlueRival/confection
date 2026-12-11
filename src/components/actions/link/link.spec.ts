import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './link.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './link.samples.ts';

const TAGS = ['bx-link'];

describe('link', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-link with its defaults', async () => {
    const host = await mount('<bx-link></bx-link>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-link--on-brand', 'bx-link--subtle'],
});
