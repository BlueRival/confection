import { GLYPH, formatValue } from '../../../shared/chart.helpers';
import type { Box } from '../../../shared/label-boxes';
import { DAY, NAME_SHARE, clearSpans, labelBox, time, wrapOrCut } from '../../../shared/chart-parts/chart-parts';
import { dateFormat } from '../../../shared/language/formats';
import { textOf } from '../../../shared/language/language';
import type { GanttLayout, GanttPhase, GanttColoredPhase, GanttRow, GanttRowKind, GanttTask, GanttTimeline } from './gantt-chart.types';
import { asReader } from '../../../shared/language/reader';
import type { Audience } from '../../../shared/language/reader';

export const FONT = 13;
export const HEADER = 64;
const ROW = 34;
export const BAR = 16;
// Below this width the task list column becomes a label above each bar.
const COMPACT = 560;
const COMPACT_ROW = 52;
const COMPACT_GROUP = 32;
// The line height of a name that wraps, in px, and the lines a name or a phase label has at most before it is cut.
export const NAME_LINE = 16;
const NAME_LINES = 2;
// The width of a date range per character, as a share of the font size: tabular figures are wider than the average letter (GLYPH).
export const RANGE_GLYPH = 0.6;

const monthStart = (t: number): number => {
  const d = new Date(t);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
};
const addMonths = (t: number, n: number): number => {
  const d = new Date(t);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1);
};
const shortDate = (t: number, reader: Audience): string => dateFormat(reader, 'short').format(t);
const longDate = (t: number, reader: Audience): string => dateFormat(reader, 'long').format(t);

export const endOf = (t: GanttTask): string => (t.milestone ? t.start : (t.end ?? t.start));

// The date range of a task, as it is written on its row in a compact chart.
export const rangeOf = (t: GanttTask, reader: Audience): string =>
  t.milestone
    ? shortDate(time(t.start), reader)
    : textOf(reader, 'fromTo', { from: shortDate(time(t.start), reader), to: shortDate(time(endOf(t)), reader) });

export function phaseList(phases: readonly GanttPhase[]): GanttColoredPhase[] {
  if (phases.length) {
    return phases.map((p, i) => ({ ...p, color: Math.min(8, Math.max(1, p.color ?? i + 1)) }));
  }
  return [{ key: undefined, label: '', color: 1 }];
}

export function phaseOf(list: readonly GanttColoredPhase[], task: GanttTask): GanttColoredPhase {
  return list.find((p) => p.key === task.series) ?? list[0] ?? { key: undefined, label: '', color: 1 };
}

// Rows in drawing order: a group row for each phase (when there are phases), then its tasks.
export function rowList(tasks: readonly GanttTask[], phases: readonly GanttPhase[]): GanttRowKind[] {
  const rows: GanttRowKind[] = [];
  const list = phaseList(phases);
  const grouped = phases.length > 0;
  for (const p of list) {
    const own = tasks.filter((t) => (grouped ? phaseOf(list, t).key === p.key : true));
    if (!own.length) {
      continue;
    }
    if (grouped) {
      rows.push({ type: 'group', phase: p, tasks: own });
    }
    for (const task of own) {
      rows.push({ type: 'task', task, phase: p });
    }
  }
  return rows;
}

interface RowContext {
  w: number;
  reader: Audience;
  compact: boolean;
  grouped: boolean;
  listW: number;
  top: number;
  order: readonly GanttTask[];
}

// One row placed at `top`: the lines of its name and its height, which grows 16 px with each line after the first.
function placeRow(r: GanttRowKind, c: RowContext): GanttRow {
  const isTask = r.type === 'task';
  const range = r.type === 'task' ? rangeOf(r.task, c.reader) : '';
  const nameX = !c.compact && isTask && c.grouped ? 20 : 8;
  // A compact task shares its first line with its range, at the end; a phase label has the width of the row; a wide name has the name column less the room left of it.
  const room = c.compact ? (isTask ? c.w - 24 - range.length * FONT * RANGE_GLYPH : c.w - 16) : c.listW - nameX - 4;
  const lines = wrapOrCut(r.type === 'task' ? r.task.label : r.phase.label, Math.max(6, Math.floor(room / (FONT * GLYPH))), NAME_LINES);
  const height = (c.compact ? (isTask ? COMPACT_ROW : COMPACT_GROUP) : ROW) + (lines.length - 1) * NAME_LINE;
  // A compact task has its name above its bar, from the top of the row. Anything else has its lines centered in the row (a phase band is 2 px shorter than its row).
  const middle = c.top + (height - (isTask ? 0 : 2)) / 2;
  const baseline = c.compact && isTask ? c.top + 17 : middle - ((lines.length - 1) * NAME_LINE) / 2 + 0.32 * FONT;
  return { r, top: c.top, height, lines, nameX, baseline, range, index: r.type === 'task' ? c.order.indexOf(r.task) : -1 };
}

/**
 * The rows of the chart `w` px wide, from the top of the first row (HEADER): the one place where the height of every row is decided. The height of the chart, the drawing,
 * and the pointer all read it. A row is { r, top, height, lines, nameX, baseline, range, index }: `lines` are the lines of its name (a task) or phase label, at most 2 and cut
 * with an ellipsis only when 2 do not hold them, and its height grows 16 px with each line after the first. `end` is the bottom of the last row.
 */
export function layoutFor(rows: readonly GanttRowKind[], w: number, { grouped, reader }: { grouped: boolean; reader: Audience }): GanttLayout {
  const compact = w < COMPACT;
  const listW = compact ? 0 : Math.min(300, Math.floor(w * NAME_SHARE));
  const order = rows.flatMap((r) => (r.type === 'task' ? [r.task] : []));
  let top = HEADER;
  const placed = rows.map((r) => {
    const row = placeRow(r, { w, reader, compact, grouped, listW, top, order });
    top += row.height;
    return row;
  });
  return { compact, listW, x0: compact ? 6 : listW + 16, x1: w - 8, rows: placed, end: top };
}

// The date axis: month cells, or quarters or half years when months are too narrow for a label.
export function timelineOf(tasks: readonly GanttTask[], x0: number, x1: number): GanttTimeline {
  const first = monthStart(Math.min(...tasks.map((t) => time(t.start))));
  const last = addMonths(monthStart(Math.max(...tasks.map((t) => time(endOf(t))))), 1);
  const months: number[] = [];
  for (let m = first; m < last; m = addMonths(m, 1)) {
    months.push(m);
  }
  const perMonth = (x1 - x0) / months.length;
  const step = perMonth >= 40 ? 1 : perMonth >= 16 ? 3 : 6;
  return {
    first,
    last,
    step,
    perMonth,
    x: (t) => x0 + ((t - first) / (last - first)) * (x1 - x0),
    cells: months.filter((_, i) => i % step === 0),
    cellEnd: (m) => Math.min(last, addMonths(m, step)),
  };
}

export function monthText(line: GanttTimeline, m: number, reader: Audience): string {
  const name = dateFormat(reader, 'monthShort').format(m);
  return line.step > 1 && line.perMonth * line.step < 48 ? [...name].slice(0, 1).join('') : name;
}
export const isYearStart = (m: number, i: number): boolean => new Date(m).getUTCMonth() === 0 || i === 0;
export const yearOf = (m: number): number => new Date(m).getUTCFullYear();

// The box of every line of a name, a phase label, and a range: the Today line and the vertical runs of the connectors stop short of each of them.
export function nameBoxes(rows: readonly GanttRow[], w: number, compact: boolean): Box[] {
  return rows.flatMap((g) => [
    ...g.lines.map((line, n) => labelBox({ x: g.nameX, y: g.baseline + n * NAME_LINE, text: line, size: FONT, glyph: GLYPH })),
    ...(compact && g.range ? [labelBox({ x: w - 8, y: g.baseline, text: g.range, size: FONT, glyph: RANGE_GLYPH, anchor: 'end' })] : []),
  ]);
}

// The year and month labels of the header, which the Today line stops short of as well.
export function headerBoxes(line: GanttTimeline, reader: Audience): Box[] {
  return line.cells.flatMap((m, i) => [
    ...(isYearStart(m, i) ? [labelBox({ x: line.x(m) + 4, y: 36, text: yearOf(m), size: FONT, glyph: RANGE_GLYPH })] : []),
    labelBox({
      x: (line.x(m) + line.x(line.cellEnd(m))) / 2,
      y: 52,
      text: monthText(line, m, reader),
      size: FONT,
      glyph: RANGE_GLYPH,
      anchor: 'middle',
    }),
  ]);
}

// The path of a connector through `points` ([x, y] pairs joined in order). Its horizontal runs are drawn whole. Each vertical run stops short of every box in
// `boxes` by the label gap, so it is drawn in the pieces that clearSpans leaves, each piece a path of its own where the run was cut.
export function connectorPath(points: readonly (readonly [number, number])[], boxes: readonly Box[]): string {
  let d = '';
  let pen: readonly [number, number] | null = null;
  const moveTo = (x: number, y: number): void => {
    if (!pen || pen[0] !== x || pen[1] !== y) {
      d += `M${x},${y}`;
    }
  };
  for (let i = 1; i < points.length; i += 1) {
    const [x = 0, y = 0] = points[i] ?? [];
    const [px = 0, py = 0] = points[i - 1] ?? [];
    if (py === y) {
      moveTo(px, py);
      d += `H${x}`;
      pen = [x, y];
      continue;
    }
    const pieces = clearSpans(x, [Math.min(py, y), Math.max(py, y)], boxes);
    const ordered = y > py ? pieces : pieces.map(([from, to]): [number, number] => [to, from]).toReversed();
    for (const [from, to] of ordered) {
      moveTo(x, from);
      d += `V${to}`;
      pen = [x, to];
    }
  }
  return d;
}

// The sentence that says what a task is: its dates, its progress, and what it depends on.
export function describeTask(t: GanttTask, nameOf: (id: string) => string, reader: Audience): string {
  const start = longDate(time(t.start), reader);
  const when = t.milestone
    ? textOf(reader, 'milestoneOn', { date: start })
    : textOf(reader, 'fromTo', { from: start, to: longDate(time(endOf(t)), reader) });
  const percent = formatValue(t.progress, { format: 'percent', reader });
  const done = !t.milestone && t.progress !== null && t.progress !== undefined ? textOf(reader, 'withProgress', { when, percent }) : when;
  const after = t.dependsOn ?? [];
  if (!after.length) {
    return done;
  }
  return textOf(reader, 'taskDependsOn', {
    sentence: done,
    names: new Intl.ListFormat(asReader(reader).language, { type: 'conjunction' }).format(after.map(nameOf)),
  });
}

// The end of a task bar in px: the end of its last day.
export const barEnd = (t: GanttTask, x: (t: number) => number): number => x(time(endOf(t)) + DAY);

// The top of the bar of a row: below the name in a compact chart, centered in the row otherwise.
export const barYOf =
  (compact: boolean): ((g: GanttRow) => number) =>
  (g) =>
    compact ? g.top + 28 + (g.lines.length - 1) * NAME_LINE : g.top + (g.height - BAR) / 2;
export const barHeightOf = (compact: boolean): number => (compact ? 14 : BAR);
