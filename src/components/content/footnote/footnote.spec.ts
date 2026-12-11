import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './footnote-item.tsx';
import './footnote-ref.tsx';
import './footnote.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './footnote.samples.ts';

const TAGS = ['bx-footnote', 'bx-footnote-item', 'bx-footnote-ref'];

describe('footnote', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-footnote with its defaults', async () => {
    const host = await mount('<bx-footnote></bx-footnote>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-footnote__backlink', 'bx-footnote__item', 'bx-footnote__ref', 'bx-footnote__text'],
});
