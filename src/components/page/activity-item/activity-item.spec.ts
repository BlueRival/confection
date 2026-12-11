import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './activity-item.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './activity-item.samples.ts';

const TAGS = ['bx-activity-item'];

describe('activity-item', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-activity-item with its defaults', async () => {
    const host = await mount('<bx-activity-item></bx-activity-item>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
