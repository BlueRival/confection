import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './success-callout.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './success-callout.samples.ts';

const TAGS = ['bx-success-callout'];

describe('success-callout', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-success-callout with its defaults', async () => {
    const host = await mount('<bx-success-callout></bx-success-callout>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
