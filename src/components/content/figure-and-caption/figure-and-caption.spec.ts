import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './figure-and-caption.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './figure-and-caption.samples.ts';

const TAGS = ['bx-figure-and-caption'];

describe('figure-and-caption', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-figure-and-caption with its defaults', async () => {
    const host = await mount('<bx-figure-and-caption></bx-figure-and-caption>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
