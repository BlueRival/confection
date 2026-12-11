import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './link-card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './link-card.samples.ts';

const TAGS = ['bx-link-card'];

describe('link-card', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-link-card with its defaults', async () => {
    const host = await mount('<bx-link-card></bx-link-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
