import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './status-indicator.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './status-indicator.samples.ts';

const TAGS = ['bx-status-indicator'];

describe('status-indicator', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-status-indicator with its defaults', async () => {
    const host = await mount('<bx-status-indicator></bx-status-indicator>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['glyph'],
  classes: ['bx-status-indicator--maintenance'],
});
