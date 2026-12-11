import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './confidence-indicator.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './confidence-indicator.samples.ts';

const TAGS = ['bx-confidence-indicator'];

describe('confidence-indicator', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-confidence-indicator with its defaults', async () => {
    const host = await mount('<bx-confidence-indicator></bx-confidence-indicator>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
