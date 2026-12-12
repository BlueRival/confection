import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './gantt-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './gantt-chart.samples.ts';

describe('gantt-chart', () => {
  it('renders bx-gantt-chart with its defaults', async () => {
    const host = await mount('<bx-gantt-chart></bx-gantt-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'size', 'unit'],
  classes: [
    'bx-gantt-chart', 'bx-gantt-chart__group-label--band', 'bx-gantt-chart__range', 'bx-gantt-chart__range--outside', 'bx-gantt-chart__row-active',
    'bx-gantt-chart__task--s6', 'bx-gantt-chart__task--s7', 'bx-gantt-chart__task--s8',
    'bx-gantt-chart__task-label--active', 'bx-gantt-chart__task-label--outside',
  ],
});
