import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './pull-quote.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './pull-quote.samples.ts';

const TAGS = ['bx-pull-quote'];

describe('pull-quote', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-pull-quote with its defaults', async () => {
    const host = await mount('<bx-pull-quote></bx-pull-quote>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
