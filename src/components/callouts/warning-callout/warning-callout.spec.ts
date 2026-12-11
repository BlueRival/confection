import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './warning-callout.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './warning-callout.samples.ts';

const TAGS = ['bx-warning-callout'];

describe('warning-callout', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-warning-callout with its defaults', async () => {
    const host = await mount('<bx-warning-callout></bx-warning-callout>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
