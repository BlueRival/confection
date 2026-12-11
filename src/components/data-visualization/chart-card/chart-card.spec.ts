import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './chart-card.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './chart-card.samples.ts';

const TAGS = ['bx-chart-card'];

describe('chart-card', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-chart-card with its defaults', async () => {
    const host = await mount('<bx-chart-card></bx-chart-card>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-chart-card__placeholder'],
});
