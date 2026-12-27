// The dates and places of a Gantt chart: the month axis, the rows, and the words that describe a task.
import { describe, expect, it } from 'vitest';
import {
  barEnd,
  barHeightOf,
  barYOf,
  connectorPath,
  describeTask,
  endOf,
  headerBoxes,
  layoutFor,
  monthText,
  nameBoxes,
  phaseList,
  rangeOf,
  rowList,
  timelineOf,
} from './gantt-chart.helpers.ts';
import type { GanttTask } from './gantt-chart.types.ts';

const task = (id: string, start: string, end?: string, more: Partial<GanttTask> = {}): GanttTask => ({ id, label: id, start, end, ...more });

const name = (id: string): string => id.toUpperCase();

describe('the dates of a Gantt chart', () => {
  it('write a milestone as one day, and a task with no end as one day', () => {
    expect(endOf(task('m', '2026-03-05', '2026-04-01', { milestone: true }))).toBe('2026-03-05');
    expect(endOf(task('t', '2026-03-05'))).toBe('2026-03-05');
    expect(rangeOf(task('m', '2026-03-05', undefined, { milestone: true }), 'en')).toBe('Mar 5');
    expect(rangeOf(task('t', '2026-12-30', '2027-01-02'), 'en')).toBe('Dec 30 to Jan 2');
  });

  it('describe a task by its dates, its progress, and what it waits for', () => {
    expect(describeTask(task('t', '2026-12-30', '2027-01-02', { progress: 50, dependsOn: ['a', 'b'] }), name, 'en')).toBe(
      'December 30, 2026 to January 2, 2027, 50% complete. Depends on A and B',
    );
    expect(describeTask(task('m', '2026-02-28', undefined, { milestone: true, progress: 100, dependsOn: [] }), name, 'en')).toBe(
      'Milestone, February 28, 2026',
    );
  });

  it('cover every month from the first start to the end of the last month, across a year end', () => {
    const line = timelineOf([task('a', '2026-11-15', '2026-12-31'), task('b', '2027-02-28', '2027-02-28')], 0, 600);
    expect(line.first).toBe(Date.UTC(2026, 10, 1));
    expect(line.last).toBe(Date.UTC(2027, 2, 1));
    expect(line.cells).toHaveLength(4);
    expect(line.step).toBe(1);
    expect(line.x(line.first)).toBe(0);
    expect(line.x(line.last)).toBe(600);
    expect(barEnd(task('b', '2027-02-28', '2027-02-28'), line.x)).toBe(600);
  });

  it('widen the cells to quarters, then half years, when the months are too narrow', () => {
    const tasks = [task('a', '2026-01-01', '2026-12-31')];
    expect(timelineOf(tasks, 0, 12 * 20).step).toBe(3);
    expect(timelineOf(tasks, 0, 12 * 10).step).toBe(6);
    expect(timelineOf(tasks, 0, 12 * 10).cells).toHaveLength(2);
  });
});

describe('the rows of a Gantt chart', () => {
  it('group tasks under their phase, put a task of an unknown phase in the first, and skip a phase with no tasks', () => {
    const phases = [
      { key: 'p1', label: 'Build' },
      { key: 'p2', label: 'Ship' },
      { key: 'p3', label: 'Empty' },
    ];
    const rows = rowList([task('a', '2026-01-01', undefined, { phase: 'p2' }), task('b', '2026-01-01', undefined, { phase: 'nope' })], phases);
    expect(rows.map((r) => (r.type === 'group' ? `group ${r.phase.key}` : `task ${r.task.id}`))).toEqual([
      'group p1',
      'task b',
      'group p2',
      'task a',
    ]);
    expect(rowList([task('a', '2026-01-01')], []).map((r) => r.type)).toEqual(['task']);
    expect(
      phaseList([
        { key: 'x', label: 'X', slot: 12 },
        { key: 'y', label: 'Y', slot: 0 },
      ]).map((p) => p.slot),
    ).toEqual([8, 1]);
  });

  it('give each row a height from its lines, and end below the last one; a name that wraps makes its row taller', () => {
    const long = task('l', '2026-01-01', undefined, { label: 'A very long name for a task that cannot stay on one line of the name column' });
    const rows = rowList([task('s', '2026-01-01'), long], []);
    const wide = layoutFor(rows, 800, { grouped: false, language: 'en' });
    expect(wide.compact).toBe(false);
    const [short, tall] = wide.rows;
    expect(tall?.lines.length).toBe(2);
    expect((tall?.height ?? 0) - (short?.height ?? 0)).toBe(16);
    expect(wide.end).toBe((short?.height ?? 0) + (tall?.height ?? 0) + 64);
    expect(layoutFor(rows, 400, { grouped: false, language: 'en' }).compact).toBe(true);
    expect(layoutFor([], 800, { grouped: false, language: 'en' }).end).toBe(64);
  });

  it('join the points of a connector, and cut a vertical run where a label stands in the way', () => {
    expect(
      connectorPath(
        [
          [0, 0],
          [10, 0],
          [10, 50],
        ],
        [],
      ),
    ).toBe('M0,0H10V50');
    const cut = connectorPath(
      [
        [10, 0],
        [10, 100],
      ],
      [{ x0: 0, y0: 40, x1: 30, y1: 60 }],
    );
    expect(cut.match(/V/g)).toHaveLength(2);
    expect(
      connectorPath(
        [
          [10, 100],
          [10, 0],
        ],
        [],
      ).startsWith('M10,100V0'),
    ).toBe(true);
  });
});

describe('a Gantt chart that is narrow or wide', () => {
  const phases = [{ key: 'p1', label: 'Build' }];
  const long = 'A very long name for a task that cannot stay on one line of a narrow drawing';
  const rows = rowList(
    [task('a', '2026-11-05', '2026-12-20', { phase: 'p1', label: long }), task('b', '2027-01-10', '2027-02-03', { phase: 'p1' })],
    phases,
  );
  const at = (w: number): ReturnType<typeof layoutFor> => layoutFor(rows, w, { grouped: true, language: 'en' });

  it('puts the bar of a narrow chart below the name of its task, and that of a wide chart beside it, inside its row', () => {
    for (const w of [360, 900]) {
      const { compact, rows: placed } = at(w);
      const tasks = placed.filter(({ r }) => r.type === 'task');
      const [barY, height] = [barYOf(compact), barHeightOf(compact)];
      expect(tasks.every((g) => barY(g) >= g.top && barY(g) + height <= g.top + g.height)).toBe(true);
      const lastLine = (g: (typeof tasks)[number]): number => g.baseline + (g.lines.length - 1) * 16;
      expect(tasks.every((g) => barY(g) > lastLine(g))).toBe(compact);
    }
  });

  it('writes the dates of a task at the end of its name only in a narrow chart, and moves a task in under its phase only in a wide one', () => {
    const dates = [360, 900].map((w) => {
      const { rows: placed, compact } = at(w);
      return nameBoxes(placed, w, compact).length - placed.reduce((sum, g) => sum + g.lines.length, 0);
    });
    expect(dates).toEqual([2, 0]);
    expect([360, 900].map((w) => at(w).rows.map(({ nameX }) => nameX))).toEqual([
      [8, 8, 8],
      [8, 20, 20],
    ]);
  });

  it('writes the year at the first month and at each January, and a month as one letter where its name has no room', () => {
    const tasks = [task('a', '2026-11-05', '2027-02-03')];
    const wide = timelineOf(tasks, 0, 400);
    expect(headerBoxes(wide, 'en')).toHaveLength(4 + 2);
    expect(monthText(wide, wide.first, 'en')).toBe('Nov');
    const narrow = timelineOf(tasks, 0, 30);
    expect(monthText(narrow, narrow.first, 'en')).toBe('N');
  });
});
