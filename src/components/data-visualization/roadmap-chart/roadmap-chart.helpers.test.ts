// The places and counts of a roadmap: quarters, lanes, rows, and the Today line.
import { describe, expect, it } from 'vitest';
import {
  drawnInitiatives,
  laneRowsOf,
  layoutOf,
  orderedOf,
  quarter,
  quarterLabel,
  rangeOf,
  roadmapCounts,
  statusOf,
  textBoxes,
  todayX,
} from './roadmap-chart.helpers.ts';
import type { RoadmapInitiative, RoadmapLane, RoadmapStatus } from './roadmap-chart.types.ts';

const lanes: RoadmapLane[] = [
  { key: 'a', label: 'Alpha' },
  { key: 'b', label: 'Beta' },
];
const item = (id: string, lane: string, start: string, end: string, status?: string): RoadmapInitiative => ({
  id,
  label: id,
  lane,
  start,
  end,
  status: status as RoadmapStatus | undefined,
});

describe('the quarters of a roadmap', () => {
  it('count across the year end and write back the same quarter', () => {
    expect(quarter('2026-Q4') + 1).toBe(quarter('2027-Q1'));
    expect(quarterLabel(quarter('2027-Q1'))).toBe('Q1 2027');
    expect(quarterLabel(quarter('2026-Q4'))).toBe('Q4 2026');
    expect(Number.isNaN(quarter('soon'))).toBe(true);
  });

  it('count only the initiatives in a lane of the chart, and a status that is not known as planned', () => {
    const list = [item('x', 'a', '2026-Q1', '2026-Q1', 'done'), item('y', 'zzz', '2026-Q1', '2026-Q1'), item('z', 'b', '2026-Q1', '2026-Q1', 'late')];
    expect(drawnInitiatives(lanes, list).map((i) => i.id)).toEqual(['x', 'z']);
    expect(statusOf(list[2] as RoadmapInitiative)).toBe('planned');
    expect(roadmapCounts(lanes, list)).toEqual({ done: 1, 'in-progress': 0, planned: 1 });
    expect(roadmapCounts(null, null)).toEqual({ done: 0, 'in-progress': 0, planned: 0 });
  });
});

describe('the places of a roadmap', () => {
  it('order by lane, then start, and put an overlapping initiative on a row below', () => {
    const list = [item('late', 'a', '2026-Q3', '2026-Q4'), item('b1', 'b', '2026-Q1', '2026-Q1'), item('early', 'a', '2026-Q1', '2026-Q3')];
    const ordered = orderedOf(lanes, list);
    expect(ordered.map((i) => i.id)).toEqual(['early', 'late', 'b1']);
    const rows = laneRowsOf(lanes, ordered);
    expect(rows.map((l) => l.rows.map((r) => r.items.map((i) => i.id)))).toEqual([[['early'], ['late']], [['b1']]]);
    expect(
      laneRowsOf(lanes, orderedOf(lanes, [item('p', 'a', '2026-Q1', '2026-Q1'), item('q', 'a', '2026-Q3', '2026-Q3')])).at(0)?.rows,
    ).toHaveLength(1);
    expect(laneRowsOf(lanes, [])).toEqual([]);
  });

  it('take the range from the data, or from the given first and last quarter', () => {
    const list = [item('a', 'a', '2026-Q4', '2027-Q1'), item('b', 'a', '2026-Q2', '2026-Q3')];
    expect(rangeOf(list, '', '')).toEqual([quarter('2026-Q2'), quarter('2027-Q1')]);
    expect(rangeOf(list, '2026-Q1', '2027-Q4')).toEqual([quarter('2026-Q1'), quarter('2027-Q4')]);
  });

  it('place the Today line by the day inside its quarter, and not at all outside the range', () => {
    const layout = layoutOf(lanes, [item('a', 'a', '2026-Q1', '2026-Q4')], {
      range: [quarter('2026-Q1'), quarter('2026-Q4')],
      w: 800,
      words: { planned: 'Planned', 'in-progress': 'In progress', done: 'Done' },
    });
    const startOfQ4 = layout.x(quarter('2026-Q4'));
    expect(todayX('2026-10-01', layout)).toBeCloseTo(startOfQ4, 5);
    expect(todayX('2026-12-31', layout)).toBeGreaterThan(startOfQ4 + layout.colW * 0.98);
    expect(todayX('2026-12-31', layout)).toBeLessThan(layout.x(quarter('2026-Q4') + 1));
    expect(todayX('2025-12-31', layout)).toBeNull();
    expect(todayX('2027-01-01', layout)).toBeNull();
  });
});

describe('a roadmap that is narrow or wide', () => {
  const words = { planned: 'Planned', 'in-progress': 'In progress', done: 'Done' };
  const list = [
    item('A name that is much too long for one line of a narrow drawing', 'a', '2026-Q3', '2027-Q1'),
    item('Short', 'a', '2026-Q3', '2026-Q3', 'done'),
    item('Last', 'b', '2027-Q2', '2027-Q2'),
  ];
  const at = (w: number): ReturnType<typeof layoutOf> => layoutOf(lanes, list, { range: rangeOf(list, '', ''), w, words });

  it('gives each initiative of a narrow drawing a row of its own, with its name above its bar and the bar in the row', () => {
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

  it.each([320, 1200])('keeps every text inside a drawing %i px wide, with the year at the first quarter and at each January', (w) => {
    const layout = at(w);
    const boxes = textBoxes(layout);
    expect(boxes.every(({ x0, x1 }) => x0 >= -8 && x1 <= w + 8)).toBe(true);
    const names = layout.bars.reduce((sum, { lines }) => sum + lines.length, 0);
    const [lanesDrawn, years, quarters, states] = [2, 2, 4, 3];
    expect(boxes).toHaveLength(lanesDrawn + years + quarters + states + names);
  });
});
