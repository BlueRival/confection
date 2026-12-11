import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './scroll-wrapper.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './scroll-wrapper.samples.ts';

const TAGS = ['bx-scroll-wrapper'];

describe('scroll-wrapper', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-scroll-wrapper with its defaults', async () => {
    const host = await mount('<bx-scroll-wrapper></bx-scroll-wrapper>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-scroll-wrapper', 'bx-scroll-wrapper--framed', 'bx-scroll-wrapper__frame', 'bx-scroll-wrapper__scroller'],
});
