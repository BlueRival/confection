import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './status-strip.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './status-strip.samples.ts';

const TAGS = ['bx-status-strip'];

describe('status-strip', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-status-strip with its defaults', async () => {
    const host = await mount('<bx-status-strip></bx-status-strip>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'size', 'unit'],
  classes: ['bx-status-strip', 'bx-status-strip__active'],
});
