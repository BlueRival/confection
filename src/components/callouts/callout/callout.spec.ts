import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './callout.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './callout.samples.ts';

const TAGS = ['bx-callout'];

describe('callout', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-callout with its defaults', async () => {
    const host = await mount('<bx-callout></bx-callout>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-callout--brand'],
});
