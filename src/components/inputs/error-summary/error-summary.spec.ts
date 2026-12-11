import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './error-summary.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './error-summary.samples.ts';

const TAGS = ['bx-error-summary'];

describe('error-summary', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-error-summary with its defaults', async () => {
    const host = await mount('<bx-error-summary></bx-error-summary>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
