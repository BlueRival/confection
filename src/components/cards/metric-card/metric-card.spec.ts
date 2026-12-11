import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './metric-card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './metric-card.samples.ts';

const TAGS = ['bx-metric-card'];

describe('metric-card', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-metric-card with its defaults', async () => {
    const host = await mount('<bx-metric-card></bx-metric-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-metric-card__area', 'bx-metric-card__line'],
});
