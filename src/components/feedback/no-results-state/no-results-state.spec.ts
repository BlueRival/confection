import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './no-results-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './no-results-state.samples.ts';

const TAGS = ['bx-no-results-state'];

describe('no-results-state', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-no-results-state with its defaults', async () => {
    const host = await mount('<bx-no-results-state></bx-no-results-state>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['searched'],
  classes: ['bx-no-results-state__heading'],
});
