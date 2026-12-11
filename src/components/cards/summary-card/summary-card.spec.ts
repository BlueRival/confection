import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './summary-card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './summary-card.samples.ts';

const TAGS = ['bx-summary-card'];

describe('summary-card', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-summary-card with its defaults', async () => {
    const host = await mount('<bx-summary-card></bx-summary-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['skeletonRows'],
});
