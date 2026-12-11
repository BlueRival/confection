import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './error-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './error-state.samples.ts';

const TAGS = ['bx-error-state'];

describe('error-state', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-error-state with its defaults', async () => {
    const host = await mount('<bx-error-state></bx-error-state>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['statusHref', 'variant'],
});
