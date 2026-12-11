import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './gantt-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './gantt-chart.samples.ts';

const TAGS = ['bx-gantt-chart'];

describe('gantt-chart', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-gantt-chart with its defaults', async () => {
    const host = await mount('<bx-gantt-chart></bx-gantt-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['reference-line', 'tooltip'],
  settings: ['dependencies', 'emptyHeading', 'emptyText', 'format', 'size', 'today', 'unit'],
  classes: [
    'bx-gantt-chart', 'bx-gantt-chart__arrow', 'bx-gantt-chart__bar', 'bx-gantt-chart__dependency', 'bx-gantt-chart__group-band',
    'bx-gantt-chart__group-label', 'bx-gantt-chart__group-label--band', 'bx-gantt-chart__milestone', 'bx-gantt-chart__month',
    'bx-gantt-chart__phase-bar', 'bx-gantt-chart__progress', 'bx-gantt-chart__range', 'bx-gantt-chart__range--outside', 'bx-gantt-chart__row-active',
    'bx-gantt-chart__task', 'bx-gantt-chart__task--s2', 'bx-gantt-chart__task--s3', 'bx-gantt-chart__task--s4', 'bx-gantt-chart__task--s5',
    'bx-gantt-chart__task--s6', 'bx-gantt-chart__task--s7', 'bx-gantt-chart__task--s8', 'bx-gantt-chart__task-label',
    'bx-gantt-chart__task-label--active', 'bx-gantt-chart__task-label--outside', 'bx-gantt-chart__year',
  ],
});
