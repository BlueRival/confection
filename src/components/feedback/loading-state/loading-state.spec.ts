import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './loading-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './loading-state.samples.ts';

const TAGS = ['bx-loading-state'];

describe('loading-state', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-loading-state with its defaults', async () => {
    const host = await mount('<bx-loading-state></bx-loading-state>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['shape'],
});
