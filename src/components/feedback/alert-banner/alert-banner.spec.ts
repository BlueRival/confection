import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './alert-banner.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './alert-banner.samples.ts';

const TAGS = ['bx-alert-banner'];

describe('alert-banner', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-alert-banner with its defaults', async () => {
    const host = await mount('<bx-alert-banner></bx-alert-banner>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-alert-banner--emergency', 'bx-alert-banner--success'],
});
