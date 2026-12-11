import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './inline-edit.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './inline-edit.samples.ts';

const TAGS = ['bx-inline-edit'];

describe('inline-edit', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-inline-edit with its defaults', async () => {
    const host = await mount('<bx-inline-edit></bx-inline-edit>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['error', 'headingLevel', 'note', 'saving', 'variant'],
});
