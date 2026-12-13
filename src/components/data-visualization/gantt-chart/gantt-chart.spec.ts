import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './gantt-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './gantt-chart.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { textsOf } from '../../../../spec-support/user.ts';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';

describe('gantt-chart', () => {
  it('renders cf-gantt-chart with its defaults', async () => {
    const host = await mount('<cf-gantt-chart></cf-gantt-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('gantt-chart by a person', () => {
  const TASKS = [{ id: 't1', label: 'Task one', phase: 'P1', start: '2026-10-01', end: '2026-10-11', progress: 50 }, { id: 't2', label: 'Ship', phase: 'P1', start: '2026-10-20', milestone: true }];
  const PHASES = [{ label: 'P1' }];

  it('reads each task with its dates and progress, a milestone with one date, goes round at the end, and tells the page once for each move', async () => {
    const host = await mountElement('cf-gantt-chart', { tasks: TASKS, phases: PHASES });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'End', 'Home']);
    expect(texts).toEqual([
      'Task one, P1: October 1, 2026 to October 11, 2026, 50% complete', 'Ship, P1: Milestone, October 20, 2026',
      'Task one, P1: October 1, 2026 to October 11, 2026, 50% complete', 'Ship, P1: Milestone, October 20, 2026', 'Task one, P1: October 1, 2026 to October 11, 2026, 50% complete',
    ]);
    expect(told.map((t) => Reflect.get(t as object, 'id'))).toEqual(['t1', 't2', 't1', 't2', 't1']);
  });

  it('shows its own empty state with no tasks, and writes the table with one row for each task', async () => {
    const host = await mountElement('cf-gantt-chart', { tasks: TASKS, phases: PHASES });
    expect(textsOf(host, 'tbody tr')).toEqual(['Task oneP1October 1, 2026October 11, 202650%None', 'ShipP1October 20, 2026MilestoneNoneNone']);
    const empty = await mountElement('cf-gantt-chart', { tasks: [], emptyHeading: 'No plan' });
    expect(Reflect.get(empty.shadowRoot?.querySelector('cf-chart-empty-state') as object, 'heading')).toBe('No plan');
  });
});

describe('gantt-chart compact layout', () => {
  const WIDTH = 400;
  const TASKS = [
    { id: 'a', label: 'Design', start: '2026-10-01', end: '2026-10-10' },
    { id: 'b', label: 'Build', start: '2026-10-06', end: '2026-10-20' },
    { id: 'c', label: 'Launch', start: '2026-10-31', milestone: true },
  ];

  it('under 560 px draws every task with its name and range, and bars inside the drawing that follow the dates', async () => {
    const root = await drawChart('cf-gantt-chart', { tasks: TASKS }, WIDTH);
    const plot = root.querySelector('[part="plot"] svg') as Element;
    expect([...plot.querySelectorAll('.cf-gantt-chart__task-label--outside')].map((t) => t.textContent)).toEqual(['Design', 'Build', 'Launch']);
    expect([...plot.querySelectorAll('.cf-gantt-chart__range--outside')].map((t) => t.textContent)).toEqual(['Oct 1 to Oct 10', 'Oct 6 to Oct 20', 'Oct 31']);
    expect(plot.querySelectorAll('.cf-gantt-chart__milestone')).toHaveLength(1);
    // One month of 31 days across x 6 to 392: a day is 386 / 31 px, and a bar covers its last day.
    const day = (WIDTH - 14) / 31;
    const bars = [...plot.querySelectorAll('rect.cf-gantt-chart__bar')].map((r) => ['x', 'width'].map((n) => Number(r.getAttribute(n))));
    expect(bars).toHaveLength(2);
    const [first = [], second = []] = bars;
    expect(first[0]).toBeCloseTo(6 + 0.5, 6);
    expect(first[1]).toBeCloseTo(10 * day - 1, 6);
    expect(second[0]).toBeCloseTo(6 + 5 * day + 0.5, 6);
    expect(second[1]).toBeCloseTo(15 * day - 1, 6);
    for (const [x = 0, width = 0] of bars) expect(x + width).toBeLessThanOrEqual(WIDTH - 8);
  });

  it.each([
    ['no phases and no milestones', [], [{ id: 'a', label: 'A', start: '2026-10-01' }], null],
    ['one phase and no milestones', [{ label: 'One' }], [{ id: 'a', label: 'A', phase: 'One', start: '2026-10-01' }], null],
    ['phases and no milestones', [{ label: 'One' }, { label: 'Two' }], [{ id: 'a', label: 'A', phase: 'One', start: '2026-10-01' }], ['One', 'Two']],
    ['milestones and no phases', [], [{ id: 'a', label: 'A', start: '2026-10-01', milestone: true }], ['Milestone']],
  ])('lists only what is drawn in the legend: %s', async (_name, phases, tasks, expected) => {
    const root = await drawChart('cf-gantt-chart', { tasks, phases }, 400);
    const legend = root.querySelector('[part="legend"]');
    if (expected === null) expect(legend).toBeNull();
    else expect([...(legend?.querySelectorAll('.cf-legend__label') ?? [])].map((l) => l.textContent)).toEqual(expected);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'size', 'unit'],
  classes: [
    'cf-gantt-chart', 'cf-gantt-chart__group-label--band', 'cf-gantt-chart__range', 'cf-gantt-chart__range--outside', 'cf-gantt-chart__row-active',
    'cf-gantt-chart__task--s6', 'cf-gantt-chart__task--s7', 'cf-gantt-chart__task--s8',
    'cf-gantt-chart__task-label--active', 'cf-gantt-chart__task-label--outside',
  ],
});
