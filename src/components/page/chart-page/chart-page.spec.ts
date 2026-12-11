import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './chart-page-item.tsx';
import './chart-page.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './chart-page.samples.ts';

const TAGS = ['bx-chart-page', 'bx-chart-page-item'];

describe('chart-page', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-chart-page with its defaults', async () => {
    const host = await mount('<bx-chart-page></bx-chart-page>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['eyebrow', 'heading', 'lead'],
});
