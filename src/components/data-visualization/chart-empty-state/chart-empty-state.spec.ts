import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './chart-empty-state.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './chart-empty-state.samples.ts';

const TAGS = ['bx-chart-empty-state'];

describe('chart-empty-state', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-chart-empty-state with its defaults', async () => {
    const host = await mount('<bx-chart-empty-state></bx-chart-empty-state>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples);
