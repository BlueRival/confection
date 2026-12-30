// The places of the lanes layout: periods, lanes, rows, and the Today line.
import { describe, expect, it } from 'vitest';
import {
  NAME_LINE,
  laneItems,
  laneRowsOf,
  layoutOf,
  orderedOf,
  periodOf,
  periodStart,
  rangeOf,
  statusOf,
  textBoxes,
  todayX,
} from './gantt-chart.lanes.ts';
import type { Lane, LaneItem, LanePeriods } from './gantt-chart.lanes.types.ts';
import type { GanttStatus, GanttTask } from './gantt-chart.types.ts';

const lanes: Lane[] = [
  { key: 'a', label: 'Alpha' },
  { key: 'b', label: 'Beta' },
];
const item = (id: string, series: string, start: string, end: string, status?: string): GanttTask => ({
  id,
  label: id,
  series,
  start,
  end,
  status: status as GanttStatus | undefined,
});
const byQuarter: LanePeriods = { per: 4, short: (p) => `Q${(p % 4) + 1}` };
const itemsOf = (data: readonly GanttTask[]): LaneItem[] => laneItems(lanes, data, 4);
const idsOf = (items: readonly LaneItem[]): string[] => items.map((one) => one.task.id);

describe('the periods of the lanes layout', () => {
  it('count quarters and months across the year end, and give the first day of each', () => {
    expect(periodOf('2026-12-31', 4) + 1).toBe(periodOf('2027-01-01', 4));
    expect(periodOf('2026-12-31', 12) + 1).toBe(periodOf('2027-01-01', 12));
    expect(periodOf('2026-05-20', 4)).toBe(periodOf('2026-04-01', 4));
    expect(new Date(periodStart(periodOf('2026-11-20', 4), 4)).toISOString()).toBe('2026-10-01T00:00:00.000Z');
    expect(new Date(periodStart(periodOf('2026-11-20', 12), 12)).toISOString()).toBe('2026-11-01T00:00:00.000Z');
  });

  it('draw only the tasks in a lane of the chart, a task without an end in one period, and a status that is not known as planned', () => {
    const list = [
      item('x', 'a', '2026-01-01', '2026-03-31', 'done'),
      item('y', 'zzz', '2026-01-01', '2026-03-31'),
      item('z', 'b', '2026-01-01', '2026-03-31', 'late'),
    ];
    expect(idsOf(itemsOf(list))).toEqual(['x', 'z']);
    expect(statusOf(list[2] as GanttTask)).toBe('planned');
    const [open] = itemsOf([{ id: 'm', label: 'm', series: 'a', start: '2026-08-10' }]);
    expect([open?.from, open?.to]).toEqual([periodOf('2026-07-01', 4), periodOf('2026-07-01', 4)]);
  });
});

describe('the places of the lanes layout', () => {
  it('order by lane, then start, and put an overlapping task on a row below', () => {
    const list = [
      item('late', 'a', '2026-07-01', '2026-12-31'),
      item('b1', 'b', '2026-01-01', '2026-03-31'),
      item('early', 'a', '2026-01-01', '2026-09-30'),
    ];
    const ordered = orderedOf(lanes, itemsOf(list));
    expect(idsOf(ordered)).toEqual(['early', 'late', 'b1']);
    const rows = laneRowsOf(lanes, ordered);
    expect(rows.map((l) => l.rows.map((r) => idsOf(r.items)))).toEqual([[['early'], ['late']], [['b1']]]);
    expect(
      laneRowsOf(lanes, orderedOf(lanes, itemsOf([item('p', 'a', '2026-01-01', '2026-03-31'), item('q', 'a', '2026-07-01', '2026-09-30')]))).at(0)
        ?.rows,
    ).toHaveLength(1);
    expect(laneRowsOf(lanes, [])).toEqual([]);
  });

  it('take the range from the data, or from the given first and last quarter', () => {
    const list = [item('a', 'a', '2026-10-01', '2027-03-31'), item('b', 'a', '2026-04-01', '2026-09-30')];
    expect(rangeOf(itemsOf(list), { from: '', to: '' }, 4)).toEqual([periodOf('2026-04-01', 4), periodOf('2027-01-01', 4)]);
    expect(rangeOf(itemsOf(list), { from: '2026-02-10', to: '2027-11-30' }, 4)).toEqual([periodOf('2026-01-01', 4), periodOf('2027-10-01', 4)]);
  });

  it('place the Today line by the day inside its quarter, and not at all outside the range', () => {
    const layout = layoutOf(lanes, itemsOf([item('a', 'a', '2026-01-01', '2026-12-31')]), {
      range: [periodOf('2026-01-01', 4), periodOf('2026-10-01', 4)],
      w: 800,
      words: { planned: 'Planned', 'in-progress': 'In progress', done: 'Done' },
      periods: byQuarter,
    });
    const startOfQ4 = layout.x(periodOf('2026-10-01', 4));
    expect(todayX('2026-10-01', layout)).toBeCloseTo(startOfQ4, 5);
    expect(todayX('2026-12-31', layout)).toBeGreaterThan(startOfQ4 + layout.colW * 0.98);
    expect(todayX('2026-12-31', layout)).toBeLessThan(layout.x(periodOf('2026-10-01', 4) + 1));
    expect(todayX('2025-12-31', layout)).toBeNull();
    expect(todayX('2027-01-01', layout)).toBeNull();
  });
});

describe('a lanes layout that is narrow or wide', () => {
  const words = { planned: 'Planned', 'in-progress': 'In progress', done: 'Done' };
  const list = [
    item('A name that is much too long for one line of a narrow drawing', 'a', '2026-07-01', '2027-03-31'),
    item('Short', 'a', '2026-07-01', '2026-09-30', 'done'),
    item('Last', 'b', '2027-04-01', '2027-06-30'),
  ];
  const at = (w: number): ReturnType<typeof layoutOf> =>
    layoutOf(lanes, itemsOf(list), { range: rangeOf(itemsOf(list), { from: '', to: '' }, 4), w, words, periods: byQuarter });

  it('gives each task of a narrow drawing a row of its own, with its name above its bar and the bar in the row', () => {
    const { compact, bars, bottom } = at(320);
    expect(compact).toBe(true);
    expect(bars.map(({ lines }) => lines.length)).toEqual([1, 2, 1]);
    const ends = bars.map(({ by, bh }) => by + bh);
    expect(bars.every(({ y, by }, i) => by > y && y >= (ends[i - 1] ?? 0))).toBe(true);
    expect(bottom).toBeGreaterThan(ends.at(-1) ?? 0);
  });

  it('writes the status in a wide bar that has room for it, and never in a narrow one', () => {
    expect(at(320).bars.map(({ showStatus }) => showStatus)).toEqual([false, false, false]);
    expect(at(1200).bars.map(({ showStatus }) => showStatus)).toEqual([true, true, true]);
    expect(at(700).bars.map(({ showStatus, bw }) => showStatus === bw >= 130)).toEqual([true, true, true]);
  });

  it('leaves room above and below the text of each wide bar, with a name of one line or two', () => {
    const { bars } = at(700);
    expect(new Set(bars.map(({ lines }) => lines.length))).toEqual(new Set([1, 2]));
    for (const { by, bh, textTop, lines, showStatus } of bars) {
      // The first and the last line are centered on these heights, and half a line is 6.5 px high.
      const last = textTop + (showStatus ? lines.length * NAME_LINE + 2 : (lines.length - 1) * NAME_LINE);
      expect(textTop - 6.5 - by).toBeGreaterThanOrEqual(6);
      expect(by + bh - last - 6.5).toBeGreaterThanOrEqual(6);
    }
  });

  it.each([320, 1200])('keeps every text inside a drawing %i px wide, with the year at the first quarter and at each January', (w) => {
    const layout = at(w);
    const boxes = textBoxes(layout);
    expect(boxes.every(({ x0, x1 }) => x0 >= -8 && x1 <= w + 8)).toBe(true);
    const names = layout.bars.reduce((sum, { lines }) => sum + lines.length, 0);
    const [lanesDrawn, years, quarters, states] = [2, 2, 4, 3];
    expect(boxes).toHaveLength(lanesDrawn + years + quarters + states + names);
  });
});
