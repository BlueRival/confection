import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './meter-bar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './meter-bar.samples.ts';

const TAGS = ['bx-meter-bar'];

describe('meter-bar', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-meter-bar with its defaults', async () => {
    const host = await mount('<bx-meter-bar></bx-meter-bar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['size', 'state', 'status'],
});
