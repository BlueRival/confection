import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './multi-series-line-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './multi-series-line-chart.samples.ts';

const TAGS = ['bx-multi-series-line-chart'];

describe('multi-series-line-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-multi-series-line-chart with its defaults', async () => {
    const host = await mount('<bx-multi-series-line-chart></bx-multi-series-line-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['format', 'headingLevel', 'label', 'layout', 'max', 'min', 'summary'],
});
