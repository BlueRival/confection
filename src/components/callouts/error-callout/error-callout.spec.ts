import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './error-callout.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './error-callout.samples.ts';

const TAGS = ['bx-error-callout'];

describe('error-callout', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-error-callout with its defaults', async () => {
    const host = await mount('<bx-error-callout></bx-error-callout>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
