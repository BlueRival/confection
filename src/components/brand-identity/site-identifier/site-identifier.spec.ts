import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './site-identifier.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './site-identifier.samples.ts';

const TAGS = ['bx-site-identifier'];

describe('site-identifier', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-site-identifier with its defaults', async () => {
    const host = await mount('<bx-site-identifier></bx-site-identifier>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-site-identifier__logo'],
});
