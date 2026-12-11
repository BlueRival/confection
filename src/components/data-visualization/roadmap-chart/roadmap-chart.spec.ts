import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './roadmap-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './roadmap-chart.samples.ts';

const TAGS = ['bx-roadmap-chart'];

describe('roadmap-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-roadmap-chart with its defaults', async () => {
    const host = await mount('<bx-roadmap-chart></bx-roadmap-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['reference-line', 'tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'from', 'size', 'to', 'today', 'unit'],
  classes: [
    'bx-roadmap-chart', 'bx-roadmap-chart__bar--active', 'bx-roadmap-chart__lane-band', 'bx-roadmap-chart__lane-label',
    'bx-roadmap-chart__lane-label--band', 'bx-roadmap-chart__name', 'bx-roadmap-chart__name--done', 'bx-roadmap-chart__name--outside',
    'bx-roadmap-chart__quarter', 'bx-roadmap-chart__status', 'bx-roadmap-chart__status--done', 'bx-roadmap-chart__status--outside',
    'bx-roadmap-chart__year',
  ],
});
