import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './live-region-announcer.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './live-region-announcer.samples.ts';

const TAGS = ['bx-live-region-announcer'];

describe('live-region-announcer', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-live-region-announcer with its defaults', async () => {
    const host = await mount('<bx-live-region-announcer></bx-live-region-announcer>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-live-region-announcer', 'bx-live-region-announcer__region'],
});
