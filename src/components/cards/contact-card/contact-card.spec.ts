import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './contact-card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './contact-card.samples.ts';

const TAGS = ['bx-contact-card'];

describe('contact-card', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-contact-card with its defaults', async () => {
    const host = await mount('<bx-contact-card></bx-contact-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
