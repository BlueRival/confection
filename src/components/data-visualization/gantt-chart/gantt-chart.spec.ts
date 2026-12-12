import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './gantt-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './gantt-chart.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { textsOf } from '../../../../spec-support/user.ts';

describe('gantt-chart', () => {
  it('renders bx-gantt-chart with its defaults', async () => {
    const host = await mount('<bx-gantt-chart></bx-gantt-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('gantt-chart by a person', () => {
  const TASKS = [{ id: 't1', label: 'Task one', phase: 'P1', start: '2026-10-01', end: '2026-10-11', progress: 50 }, { id: 't2', label: 'Ship', phase: 'P1', start: '2026-10-20', milestone: true }];
  const PHASES = [{ label: 'P1' }];

  it('reads each task with its dates and progress, a milestone with one date, goes round at the end, and tells the page once for each move', async () => {
    const host = await mountElement('bx-gantt-chart', { tasks: TASKS, phases: PHASES });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'End', 'Home']);
    expect(texts).toEqual([
      'Task one, P1: October 1, 2026 to October 11, 2026, 50% complete', 'Ship, P1: Milestone, October 20, 2026',
      'Task one, P1: October 1, 2026 to October 11, 2026, 50% complete', 'Ship, P1: Milestone, October 20, 2026', 'Task one, P1: October 1, 2026 to October 11, 2026, 50% complete',
    ]);
    expect(told.map((t) => Reflect.get(t as object, 'id'))).toEqual(['t1', 't2', 't1', 't2', 't1']);
  });

  it('shows its own empty state with no tasks, and writes the table with one row for each task', async () => {
    const host = await mountElement('bx-gantt-chart', { tasks: TASKS, phases: PHASES });
    expect(textsOf(host, 'tbody tr')).toEqual(['Task oneP1October 1, 2026October 11, 202650%None', 'ShipP1October 20, 2026MilestoneNoneNone']);
    const empty = await mountElement('bx-gantt-chart', { tasks: [], emptyHeading: 'No plan' });
    expect(Reflect.get(empty.shadowRoot?.querySelector('bx-chart-empty-state') as object, 'heading')).toBe('No plan');
  });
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
