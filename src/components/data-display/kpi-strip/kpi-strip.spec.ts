import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './kpi-strip.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './kpi-strip.samples.ts';

const TAGS = ['bx-kpi-strip'];

describe('kpi-strip', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-kpi-strip with its defaults', async () => {
    const host = await mount('<bx-kpi-strip></bx-kpi-strip>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
