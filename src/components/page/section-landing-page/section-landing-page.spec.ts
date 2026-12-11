import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './section-landing-card.tsx';
import './section-landing-group.tsx';
import './section-landing-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './section-landing-page.samples.ts';

const TAGS = ['bx-section-landing-page', 'bx-section-landing-card', 'bx-section-landing-group'];

describe('section-landing-page', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-section-landing-page with its defaults', async () => {
    const host = await mount('<bx-section-landing-page></bx-section-landing-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: [''],
});
