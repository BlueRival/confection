import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './block-quote.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './block-quote.samples.ts';

const TAGS = ['bx-block-quote'];

describe('block-quote', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-block-quote with its defaults', async () => {
    const host = await mount('<bx-block-quote></bx-block-quote>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
