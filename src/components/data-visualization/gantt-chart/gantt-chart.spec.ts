import { describe, expect, it, vi } from 'vitest';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './gantt-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './gantt-chart.samples.ts';
import { BAR, NAME_LINE, barYOf } from './gantt-chart.helpers.ts';
import type { GanttRow } from './gantt-chart.types.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, point, textsOf } from '../../../../spec-support/user.ts';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';

describe('gantt-chart', () => {
  it('renders cf-gantt-chart with its defaults', async () => {
    const host = await mount('<cf-gantt-chart></cf-gantt-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('gantt-chart by a person', () => {
  const TASKS = [
    { id: 't1', label: 'Task one', series: 'P1', start: '2026-10-01', end: '2026-10-11', progress: 50 },
    { id: 't2', label: 'Ship', series: 'P1', start: '2026-10-20', milestone: true },
  ];
  const PHASES = [{ label: 'P1' }];

  it('reads each task with its dates and progress, a milestone with one date, goes round at the end, and tells the page once for each move', async () => {
    const host = await mountElement('cf-gantt-chart', { data: TASKS, series: PHASES });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'End', 'Home']);
    expect(texts).toEqual([
      'Task one, P1: October 1, 2026 to October 11, 2026, 50% complete',
      'Ship, P1: Milestone, October 20, 2026',
      'Task one, P1: October 1, 2026 to October 11, 2026, 50% complete',
      'Ship, P1: Milestone, October 20, 2026',
      'Task one, P1: October 1, 2026 to October 11, 2026, 50% complete',
    ]);
    expect(told.map((t) => Reflect.get(t as object, 'label'))).toEqual(['t1', 't2', 't1', 't2', 't1']);
  });

  it('shows its own empty state with no tasks, and writes the table with one row for each task', async () => {
    const host = await mountElement('cf-gantt-chart', { data: TASKS, series: PHASES });
    expect(textsOf(host, 'tbody tr')).toEqual(['Task oneP1October 1, 2026October 11, 202650%None', 'ShipP1October 20, 2026MilestoneNoneNone']);
    const empty = await mountElement('cf-gantt-chart', { data: [], emptyHeading: 'No plan' });
    expect(Reflect.get(empty.shadowRoot?.querySelector('cf-empty-state') as object, 'heading')).toBe('No plan');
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
    const root = await drawChart('cf-gantt-chart', { data: TASKS }, WIDTH);
    const plot = root.querySelector('[part="plot"] svg') as Element;
    expect([...plot.querySelectorAll('.cf-gantt-chart__task-label--outside')].map((t) => t.textContent)).toEqual(['Design', 'Build', 'Launch']);
    expect([...plot.querySelectorAll('.cf-gantt-chart__range--outside')].map((t) => t.textContent)).toEqual([
      'Oct 1 to Oct 10',
      'Oct 6 to Oct 20',
      'Oct 31',
    ]);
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
    for (const [x = 0, width = 0] of bars) {
      expect(x + width).toBeLessThanOrEqual(WIDTH - 8);
    }
  });

  it.each([
    ['no phases and no milestones', [], [{ id: 'a', label: 'A', start: '2026-10-01' }], null],
    ['one phase and no milestones', [{ label: 'One' }], [{ id: 'a', label: 'A', series: 'One', start: '2026-10-01' }], null],
    ['phases and no milestones', [{ label: 'One' }, { label: 'Two' }], [{ id: 'a', label: 'A', series: 'One', start: '2026-10-01' }], ['One', 'Two']],
    ['milestones and no phases', [], [{ id: 'a', label: 'A', start: '2026-10-01', milestone: true }], ['Milestone']],
  ])('lists only what is drawn in the legend: %s', async (_name, phases, tasks, expected) => {
    const root = await drawChart('cf-gantt-chart', { data: tasks, series: phases }, 400);
    const legend = root.querySelector('[part="legend"]');
    if (expected === null) {
      expect(legend).toBeNull();
    } else {
      expect([...(legend?.querySelectorAll('.cf-legend__label') ?? [])].map((l) => l.textContent)).toEqual(expected);
    }
  });

  it('reads the task in the row under the pointer, and none above the first row', async () => {
    const host = (await drawChart('cf-gantt-chart', { data: TASKS }, WIDTH)).host as HTMLElement;
    const hit = inside(host, '.cf-chart-axis__hit');
    const over = async (clientY: number): Promise<string> => {
      await point(hit, 'pointermove', { clientX: 50, clientY });
      return textsOf(host, '[aria-live="polite"]').join('');
    };
    const names = allInside(host, '.cf-gantt-chart__task-label--outside').map((label) => Number(label.getAttribute('y')));
    expect([await over(names[1] ?? 0), await over(names[0] ?? 0), await over(1)]).toEqual([
      'Build: October 6, 2026 to October 20, 2026',
      'Design: October 1, 2026 to October 10, 2026',
      '',
    ]);
  });

  it('marks today with a line in its place, whose label stays in the drawing at both ends, and draws none for a day outside the plan', async () => {
    const chip = async (today: string): Promise<[number, number] | null> => {
      const box = (await drawChart('cf-gantt-chart', { data: TASKS, today }, WIDTH)).querySelector('.cf-reference-line__chip');
      return box && [Number(box.getAttribute('x')), Number(box.getAttribute('x')) + Number(box.getAttribute('width'))];
    };
    expect([(await chip('2026-10-01'))?.[0], (await chip('2026-10-31'))?.[1], await chip('2026-12-01')]).toEqual([0, WIDTH, null]);
    const [x0, x1] = (await chip('2026-10-16')) ?? [0, 0];
    // The chip stands on a whole pixel.
    expect(Math.abs((x0 + x1) / 2 - (6 + 15.5 * ((WIDTH - 14) / 31)))).toBeLessThanOrEqual(1);
  });
});

describe('the top of a bar of gantt-chart', () => {
  const row: GanttRow = {
    r: { type: 'task', task: { id: 't', label: 'one', start: '2026-10-01' }, phase: { label: 'P', color: 1 } },
    top: 100,
    height: 40,
    lines: ['one', 'two'],
    nameX: 0,
    baseline: 0,
    range: '',
    index: 0,
  };

  it('is centered in its row, or below the name lines in a compact chart', () => {
    expect(barYOf(false)(row)).toBe(100 + (40 - BAR) / 2);
    expect(barYOf(true)(row)).toBe(100 + 28 + NAME_LINE);
  });
});

describe('gantt-chart without width', () => {
  it('ignores a pointer move that arrives after the drawing was taken away because the chart has no width', async () => {
    const resize = mockResizes();
    try {
      const host = await mountElement('cf-gantt-chart', {
        data: [{ id: 't1', label: 'Task one', start: '2026-10-01', end: '2026-10-11' }],
      });
      await resize(900);
      const area = inside(host, '.cf-chart-axis__hit');
      await resize(0);
      expect(allInside(host, '.cf-chart-axis__svg')).toHaveLength(0);
      await point(area, 'pointermove', { clientX: 50, clientY: 30 });
      expect(textsOf(host, '[aria-live="polite"]').join('')).toBe('');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe('the lanes layout by a person', () => {
  const LANES = [{ key: 'l', label: 'Lane' }];
  const ITEMS = [
    { id: 'i1', label: 'First', series: 'l', start: '2026-07-01', end: '2026-12-31', status: 'done' },
    { id: 'i2', label: 'Second', series: 'l', start: '2027-01-01', end: '2027-03-31' },
  ];

  it('reads each task with its lane, status and quarters, a missing status as Planned, and tells the page once for each move', async () => {
    const host = await mountElement('cf-gantt-chart', { layout: 'lanes', series: LANES, data: ITEMS });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowLeft']);
    expect(texts).toEqual(['First, Lane: Done, Q3 2026 to Q4 2026', 'Second, Lane: Planned, Q1 2027', 'First, Lane: Done, Q3 2026 to Q4 2026']);
    expect(told.map((t) => Reflect.get(t as object, 'label'))).toEqual(['i1', 'i2', 'i1']);
  });

  it('writes the table with one row for each task, and shows its own empty state with none', async () => {
    const host = await mountElement('cf-gantt-chart', { layout: 'lanes', series: LANES, data: ITEMS });
    expect(textsOf(host, 'tbody tr')).toEqual(['FirstLaneQ3 2026Q4 2026Done', 'SecondLaneQ1 2027Q1 2027Planned']);
    const empty = await mountElement('cf-gantt-chart', { layout: 'lanes', series: LANES, data: [], emptyHeading: 'Nothing planned' });
    expect(Reflect.get(empty.shadowRoot?.querySelector('cf-empty-state') as object, 'heading')).toBe('Nothing planned');
  });
});

const numbersOf = (el: Element, ...names: string[]): number[] => names.map((n) => Number(el.getAttribute(n)));

describe('the lanes layout in a narrow container', () => {
  const LANES = [
    { key: 'a', label: 'Alpha' },
    { key: 'b', label: 'Beta' },
  ];
  const ITEMS = [
    { id: 'i1', label: 'Build', series: 'a', start: '2026-01-01', end: '2026-09-30', status: 'done' },
    { id: 'i2', label: 'Test', series: 'a', start: '2026-04-01', end: '2026-12-31', status: 'in-progress' },
    { id: 'i3', label: 'Ship', series: 'b', start: '2026-10-01', end: '2026-12-31' },
  ];
  const WIDTH = 400;

  it('under 560 px draws every lane and task with its name and status, inside the drawing, one under the other', async () => {
    const root = await drawChart('cf-gantt-chart', { layout: 'lanes', series: LANES, data: ITEMS }, WIDTH);
    const plot = root.querySelector('[part="plot"] svg') as Element;
    expect([...plot.querySelectorAll('.cf-gantt-chart__lane-label--band')].map((t) => t.textContent)).toEqual(['Alpha', 'Beta']);
    expect([...plot.querySelectorAll('.cf-gantt-chart__lane-name--outside')].map((t) => t.textContent)).toEqual(['Build', 'Test', 'Ship']);
    expect([...plot.querySelectorAll('.cf-gantt-chart__lane-status--outside')].map((t) => t.textContent)).toEqual(['Done', 'In progress', 'Planned']);
    expect(plot.querySelectorAll('.cf-gantt-chart__lane-label:not(.cf-gantt-chart__lane-label--band)')).toHaveLength(0);
    const bars = [...plot.querySelectorAll('rect.cf-gantt-chart__lane-bar')].map((r) => numbersOf(r, 'x', 'y', 'width', 'height'));
    expect(bars).toHaveLength(3);
    for (const [x = 0, , width = 0] of bars) {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x + width).toBeLessThanOrEqual(WIDTH);
    }
    // Items that overlap in time are in separate rows: a one-line task has a row of 56 px, so the names are at least that far apart.
    const nameYs = [...plot.querySelectorAll('.cf-gantt-chart__lane-name--outside')].map((t) => Number(t.getAttribute('y')));
    for (let i = 1; i < nameYs.length; i += 1) {
      expect((nameYs[i] ?? 0) - (nameYs[i - 1] ?? 0)).toBeGreaterThanOrEqual(56);
    }
  });

  it('puts each name at the left and each status word at the right edge, and sets bars by quarter', async () => {
    const root = await drawChart('cf-gantt-chart', { layout: 'lanes', series: LANES, data: ITEMS, from: '2026-01-01', to: '2026-12-31' }, WIDTH);
    const plot = root.querySelector('[part="plot"] svg') as Element;
    for (const name of plot.querySelectorAll('.cf-gantt-chart__lane-name--outside')) {
      expect(name.getAttribute('x')).toBe('8');
    }
    for (const word of plot.querySelectorAll('.cf-gantt-chart__lane-status--outside')) {
      expect(word.getAttribute('x')).toBe(String(WIDTH - 8));
      expect(word.getAttribute('text-anchor')).toBe('end');
    }
    // 4 quarters across x 4 to 396: a column is 98 px, and a bar is inset 2 px each side.
    const [build = [], , ship = []] = [...plot.querySelectorAll('rect.cf-gantt-chart__lane-bar')].map((r) => numbersOf(r, 'x', 'width'));
    expect(build).toEqual([6, 3 * 98 - 4]);
    expect(ship).toEqual([4 + 3 * 98 + 2, 98 - 4]);
  });

  it('draws a ring around the bar of the task being read, and a today line only in the quarters shown', async () => {
    const settings = { layout: 'lanes', series: LANES, data: ITEMS, from: '2026-01-01', to: '2026-12-31' };
    const root = await drawChart('cf-gantt-chart', { ...settings, today: '2026-05-01' }, WIDTH);
    expect([root.querySelectorAll('.cf-gantt-chart__lane-bar--active').length, root.querySelectorAll('[part="reference-line"]').length]).toEqual([
      0, 1,
    ]);
    await readKeys(root.host as HTMLElement, ['ArrowRight']);
    const ring = root.querySelector('.cf-gantt-chart__lane-bar--active') as Element;
    const bar = ring.parentElement?.querySelector('.cf-gantt-chart__lane-bar') as Element;
    const [x = 0, y = 0, width = 0, height = 0] = numbersOf(bar, 'x', 'y', 'width', 'height');
    expect(numbersOf(ring, 'x', 'y', 'width', 'height')).toEqual([x - 2, y - 2, width + 4, height + 4]);
    expect((await drawChart('cf-gantt-chart', { ...settings, today: '2027-05-01' }, WIDTH)).querySelector('[part="reference-line"]')).toBeNull();
  });
});

describe('a lanes layout that loses its width', () => {
  const LANES = [{ key: 'l', label: 'Lane' }];
  const ITEMS = [{ id: 'i1', label: 'First', series: 'l', start: '2026-07-01', end: '2026-12-31' }];

  it('ignores a pointer move that arrives after the drawing was taken away because the chart has no width', async () => {
    const resize = mockResizes();
    try {
      const host = await mountElement('cf-gantt-chart', { layout: 'lanes', series: LANES, data: ITEMS });
      await resize(600);
      const area = inside(host, '.cf-chart-axis__hit');
      await resize(0);
      expect(allInside(host, '.cf-chart-axis__svg')).toHaveLength(0);
      await point(area, 'pointermove', { clientX: 300, clientY: 80 });
      expect(textsOf(host, '[aria-live="polite"]').join('')).toBe('');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe('the lanes layout by month', () => {
  const LANES = [{ key: 'l', label: 'Lane' }];
  const ITEMS = [
    { id: 'i1', label: 'First', series: 'l', start: '2026-11-10', end: '2027-01-20', status: 'in-progress' },
    { id: 'i2', label: 'Second', series: 'l', start: '2027-02-01', end: '2027-02-14' },
    { id: 'i3', label: 'Not in a lane', start: '2027-02-01', end: '2027-02-14' },
  ];

  it('has a column for each month with its short name, the year at the first month and at January, and reads the months of a task', async () => {
    const root = await drawChart('cf-gantt-chart', { layout: 'lanes', period: 'month', series: LANES, data: ITEMS }, 900);
    expect([...root.querySelectorAll('.cf-gantt-chart__lane-period')].map((t) => t.textContent)).toEqual(['Nov', 'Dec', 'Jan', 'Feb']);
    expect([...root.querySelectorAll('.cf-gantt-chart__lane-year')].map((t) => t.textContent)).toEqual(['2026', '2027']);
    const { texts } = await readKeys(root.host as HTMLElement, ['ArrowRight', 'ArrowRight', 'ArrowRight']);
    expect(texts).toEqual([
      'First, Lane: In progress, Nov 2026 to Jan 2027',
      'Second, Lane: Planned, Feb 2027',
      'First, Lane: In progress, Nov 2026 to Jan 2027',
    ]);
  });

  it('limits the columns to the periods of from and to', async () => {
    const root = await drawChart(
      'cf-gantt-chart',
      { layout: 'lanes', period: 'month', from: '2026-12-15', to: '2027-03-01', series: LANES, data: ITEMS },
      900,
    );
    expect([...root.querySelectorAll('.cf-gantt-chart__lane-period')].map((t) => t.textContent)).toEqual(['Dec', 'Jan', 'Feb', 'Mar']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'from', 'period', 'size', 'to', 'unit'],
  classes: [
    'cf-gantt-chart',
    'cf-gantt-chart__group-label--band',
    'cf-gantt-chart__lane-band',
    'cf-gantt-chart__lane-bar--active',
    'cf-gantt-chart__lane-label--band',
    'cf-gantt-chart__lane-name--outside',
    'cf-gantt-chart__lane-status--done',
    'cf-gantt-chart__lane-status--outside',
    'cf-gantt-chart__range',
    'cf-gantt-chart__range--outside',
    'cf-gantt-chart__row-active',
    'cf-gantt-chart__task--s6',
    'cf-gantt-chart__task--s7',
    'cf-gantt-chart__task--s8',
    'cf-gantt-chart__task-label--active',
    'cf-gantt-chart__task-label--outside',
  ],
});
