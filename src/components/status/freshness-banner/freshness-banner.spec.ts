import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './freshness-banner.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './freshness-banner.samples.ts';

const TAGS = ['bx-freshness-banner'];

describe('freshness-banner', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-freshness-banner with its defaults', async () => {
    const host = await mount('<bx-freshness-banner></bx-freshness-banner>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['detail', 'late'],
});
