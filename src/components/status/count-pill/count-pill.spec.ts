import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './count-pill.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './count-pill.samples.ts';

const TAGS = ['bx-count-pill'];

describe('count-pill', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-count-pill with its defaults', async () => {
    const host = await mount('<bx-count-pill></bx-count-pill>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['tone'],
});
