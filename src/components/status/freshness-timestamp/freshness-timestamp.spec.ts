import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './freshness-timestamp.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './freshness-timestamp.samples.ts';

const TAGS = ['bx-freshness-timestamp'];

describe('freshness-timestamp', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-freshness-timestamp with its defaults', async () => {
    const host = await mount('<bx-freshness-timestamp></bx-freshness-timestamp>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['note', 'state'],
});
