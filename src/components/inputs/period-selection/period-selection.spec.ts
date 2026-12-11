import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './period-selection.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './period-selection.samples.ts';

const TAGS = ['bx-period-selection'];

describe('period-selection', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-period-selection with its defaults', async () => {
    const host = await mount('<bx-period-selection></bx-period-selection>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['error-summary'],
  settings: ['from', 'period', 'timeZone', 'to'],
});
