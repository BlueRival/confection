import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './source-reference-line.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './source-reference-line.samples.ts';

const TAGS = ['bx-source-reference-line'];

describe('source-reference-line', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-source-reference-line with its defaults', async () => {
    const host = await mount('<bx-source-reference-line></bx-source-reference-line>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
