import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './throughput-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './throughput-chart.samples.ts';

const TAGS = ['bx-throughput-chart'];

describe('throughput-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-throughput-chart with its defaults', async () => {
    const host = await mount('<bx-throughput-chart></bx-throughput-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['format', 'size'],
  classes: [
    'bx-throughput-chart__bar', 'bx-throughput-chart__bar--active', 'bx-throughput-chart__bar--s2', 'bx-throughput-chart__bar--s3',
    'bx-throughput-chart__bar--s4', 'bx-throughput-chart__bar--s5', 'bx-throughput-chart__bar--s6', 'bx-throughput-chart__bar--s7',
    'bx-throughput-chart__bar--s8', 'bx-throughput-chart__dot', 'bx-throughput-chart__dot--s2', 'bx-throughput-chart__dot--s3',
    'bx-throughput-chart__dot--s4', 'bx-throughput-chart__dot--s5', 'bx-throughput-chart__dot--s6', 'bx-throughput-chart__dot--s7',
    'bx-throughput-chart__dot--s8', 'bx-throughput-chart__key--bar', 'bx-throughput-chart__key--s1', 'bx-throughput-chart__key--s2',
    'bx-throughput-chart__key--s3', 'bx-throughput-chart__key--s4', 'bx-throughput-chart__key--s5', 'bx-throughput-chart__key--s6',
    'bx-throughput-chart__key--s7', 'bx-throughput-chart__key--s8', 'bx-throughput-chart__line', 'bx-throughput-chart__line--s2',
    'bx-throughput-chart__line--s3', 'bx-throughput-chart__line--s4', 'bx-throughput-chart__line--s5', 'bx-throughput-chart__line--s6',
    'bx-throughput-chart__line--s7', 'bx-throughput-chart__line--s8', 'bx-throughput-chart__ring', 'bx-throughput-chart__tooltip-row',
    'bx-throughput-chart__value',
  ],
});
