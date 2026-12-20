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
