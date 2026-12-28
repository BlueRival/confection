// What a bar chart draws, worked out from its data: the categories with the pieces of their bars, the plot, and the values that show.
import { barFrame } from '../../../shared/bar-chart/bar-chart.helpers';
import { GLYPH, bandScale, formatValue, linearScale, tickFormat, wrapLabel } from '../../../shared/chart.helpers';
import type { ChartRow } from '../../../shared/chart.helpers';
import {
  AXIS_GLYPH,
  FONT,
  boxesTouch,
  fitTicks,
  keepInside,
  keepValuesClear,
  nameChars,
  textWidth,
  thinEvery,
  valueBox,
} from '../../../shared/chart-parts/chart-parts';
import type { AxisNames } from '../../../shared/chart-parts/chart-parts.axis';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import type { Box } from '../../../shared/label-boxes';
import { dateText } from '../../../shared/language/formats';
import type { Audience } from '../../../shared/language/reader';
import type { BarDrawing, BarGroup, BarPart, BarPiece, BarPlot, BarSeries, BarValue } from './bar-chart.types';

// The space between two bars of a category, and between two pieces of a bar, in px.
export const GAP = 2;
const MAX_MARK = 24;
// The least width of one of several bars that lie side by side, so the value at its end has a line of its own.
const MIN_LYING = 16;
// The part of a category that its bars take.
const FILLED = 0.7;
const ROWS: { readonly [size: string]: number | undefined; readonly md: number } = { sm: 36, md: 44, lg: 52 };
const TOP = 24;
const LYING_TOP = 8;
const LYING_AXIS = 30;
// The height of the row above lying bars that holds the label of one reference line.
export const REFERENCE_ROW = 18;
// Up to this many bars all show their value. With more of them, the highest shows its own.
const FEW_BARS = 6;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Whether every category is a day, written as 2026-10-01. The names of days are in an order, so an axis with little room may leave some out. */
export const areDates = (groups: readonly { id: string }[]): boolean => groups.length > 0 && groups.every(({ id }) => ISO_DATE.test(id));

/** Each series keeps the color it names, or takes the slot of its position. */
export const partsOf = (series: readonly BarSeries[]): BarPart[] =>
  series.map(({ key, label, color }, i) => ({ key, label, color: typeof color === 'string' ? color : Math.min(8, Math.max(1, color ?? i + 1)) }));

const numberIn = (row: ChartRow, key: string): number | null => {
  const value = row.values?.[key];
  return typeof value === 'number' ? value : null;
};

// The pieces of one bar, one on the other. A part of a whole is never below zero. A bar whose parts are all zero keeps one of them, which holds its total.
function stackOf(row: ChartRow, parts: readonly BarPart[]): BarPiece[] {
  const known = parts.filter(({ key }) => numberIn(row, key) !== null).map((part) => ({ part, value: Math.max(0, numberIn(row, part.key) ?? 0) }));
  const filled = known.filter(({ value }) => value > 0);
  const shown = filled.length > 0 ? filled : known.slice(0, 1);
  let sum = 0;
  return shown.map(({ part, value }, i) => {
    const from = sum;
    sum += value;
    return { ...part, slot: 0, value, from, to: sum, first: i === 0, last: i === shown.length - 1 };
  });
}

// One bar for each series that has a value.
const sideBySide = (row: ChartRow, parts: readonly BarPart[]): BarPiece[] =>
  parts.flatMap((part, slot) => {
    const value = numberIn(row, part.key);
    return value === null ? [] : [{ ...part, slot, value, from: 0, to: value, first: true, last: true }];
  });

const oneBar = (row: ChartRow, color: number): BarPiece[] =>
  typeof row.value === 'number' ? [{ key: '', label: '', color, slot: 0, value: row.value, from: 0, to: row.value, first: true, last: true }] : [];

export interface GroupOptions {
  data: readonly ChartRow[];
  parts: readonly BarPart[];
  stacked: boolean;
  color: number;
  sort: 'none' | 'value';
  reader: Audience;
}

const sizeOf = ({ pieces }: BarGroup): number => pieces.reduce((sum, { value }) => sum + value, 0);

/** The categories in the order they are drawn: the order of the data, or the largest first. */
export function groupsOf({ data, parts, stacked, color, sort, reader }: GroupOptions): BarGroup[] {
  const groups = data.map((row): BarGroup => {
    const id = row.label ?? '';
    const pieces = parts.length === 0 ? oneBar(row, color) : stacked ? stackOf(row, parts) : sideBySide(row, parts);
    const values = Object.fromEntries(parts.map(({ key }) => [key, numberIn(row, key)]));
    const value = parts.length === 0 ? (row.value ?? null) : stacked ? pieces.reduce((sum, piece) => sum + piece.value, 0) : null;
    return { id, label: dateText(reader, id, 'shortFull'), name: dateText(reader, id, 'short'), value, values, pieces };
  });
  return sort === 'value' ? groups.toSorted((a, b) => sizeOf(b) - sizeOf(a)) : groups;
}

/** The height of one category of lying bars: the height that the size asks for, or what the values of its bars need. */
export const rowOf = (size: string, slots: number): number => Math.max(ROWS[size] ?? ROWS.md, slots > 1 ? (slots * (MIN_LYING + GAP)) / FILLED : 0);

const barWidth = (band: number, slots: number): number => Math.max(GAP, Math.min(MAX_MARK, (band * FILLED - (slots - 1) * GAP) / slots));

const valueText = ({ fmt }: BarDrawing, value: number): string => formatValue(value, { ...fmt, compact: Math.abs(value) >= 10000 });

// The values that the axis has to reach.
const reached = ({ groups, references }: BarDrawing): number[] => [
  0,
  ...groups.flatMap(({ pieces }) => pieces.map(({ to }) => to)),
  ...references.map(({ value }) => value),
];

// The names of days under upright bars: every nth, the first among them, so that two never touch.
function dayNames(names: readonly string[], plot: { band: number; center: (i: number) => number }, depth: number): AxisNames {
  const every = thinEvery(
    names.map((name) => textWidth(name, FONT, AXIS_GLYPH)),
    plot.band,
  );
  return {
    turned: false,
    every,
    lines: names.map((name, i) => (i % every === 0 ? [name] : null)),
    xs: names.map((_, i) => plot.center(i)),
    depth,
    reach: 0,
  };
}

/** The plot of upright bars. It is taller than `drawing.height` by what the names of the categories need beyond the usual room. */
export function uprightPlot(drawing: BarDrawing, w: number): BarPlot {
  const days = areDates(drawing.groups);
  const names = drawing.groups.map(({ name }) => name);
  const frame = barFrame({
    labels: days ? names.map(() => '') : names,
    values: reached(drawing),
    below: drawing.labels !== 'none',
    w,
    height: drawing.height,
    fmt: drawing.fmt,
    padding: 1 - FILLED,
  });
  const h = drawing.height + frame.bottom - frame.usual;
  const base = h - frame.bottom;
  return {
    w,
    h,
    left: frame.left,
    top: TOP,
    base,
    along: linearScale([nth(frame.ticks, 0), nth(frame.ticks, -1)], [base, TOP]),
    band: frame.x,
    mark: barWidth(frame.x.band, drawing.slots),
    ticks: frame.ticks,
    fmtTick: frame.fmtTick,
    names: days ? dayNames(names, frame.x, frame.names.depth) : frame.names,
    nameY: base + (frame.negative ? 38 : 22),
  };
}

/** The height of a drawing of lying bars: a row for each category, the axis, and a line above the plot for the label of each reference line. */
export const lyingHeight = ({ groups, references, row }: Pick<BarDrawing, 'groups' | 'references' | 'row'>): number =>
  LYING_TOP + references.length * REFERENCE_ROW + groups.length * row + LYING_AXIS;

/** The plot of lying bars, with the names of the categories at the left. */
export function lyingPlot(drawing: BarDrawing, w: number): BarPlot {
  const { groups, row, references, fmt } = drawing;
  const glyph = FONT * GLYPH;
  const chars = nameChars(w, glyph, { share: 0.5 });
  const lines = groups.map(({ name }) => wrapLabel(name, chars));
  const left = Math.ceil(Math.max(...lines.flat().map((line) => line.length)) * glyph) + 12;
  const values = reached(drawing);
  const widest = drawing.labels === 'none' ? 0 : Math.max(...values.map((v) => valueBox({ x: 0, y: 0, text: valueText(drawing, v) }).x1)) + 12;
  const [from, to] = [left + (Math.min(...values) < 0 ? widest : 0), w - Math.max(24, widest)];
  const ticks = fitTicks({
    min: Math.min(...values),
    max: Math.max(...values),
    left: from,
    right: to,
    fmt,
    count: Math.max(2, Math.round((to - from) / 90)),
  });
  const top = LYING_TOP + references.length * REFERENCE_ROW;
  const base = top + groups.length * row;
  return {
    w,
    h: base + LYING_AXIS,
    left,
    top,
    base,
    along: linearScale([nth(ticks, 0), nth(ticks, -1)], [from, to]),
    band: bandScale(groups.length, [top, base]),
    mark: barWidth(row, drawing.slots),
    ticks,
    fmtTick: tickFormat(ticks, fmt),
    names: { turned: false, every: 1, lines, xs: groups.map(() => left - 10), depth: 0, reach: 0 },
    nameY: base + 18,
  };
}

/** The middle of the bar in a slot of category `i`, across the direction of the bars. */
export const middleOf = ({ band, mark }: BarPlot, slots: number, i: number, slot: number): number =>
  band.center(i) - (slots * mark + (slots - 1) * GAP) / 2 + slot * (mark + GAP) + mark / 2;

/** The box of a piece of a bar in category `i`. Two pieces that touch each give up half of the space between them. */
export function boxOfPiece({ horizontal, slots }: BarDrawing, plot: BarPlot, i: number, piece: BarPiece): Box {
  const middle = middleOf(plot, slots, i, piece.slot);
  const [across0, across1] = [middle - plot.mark / 2, middle + plot.mark / 2];
  const ends = [plot.along(piece.from), plot.along(piece.to)];
  const outward = horizontal ? 1 : -1;
  const [start, end] = [nth(ends, 0) + (piece.first ? 0 : (outward * GAP) / 2), nth(ends, 1) - (piece.last ? 0 : (outward * GAP) / 2)];
  const [along0, along1] = [Math.min(start, end), Math.max(start, end)];
  return horizontal ? { x0: along0, y0: across0, x1: along1, y1: across1 } : { x0: across0, y0: along0, x1: across1, y1: along1 };
}

// Where the value of a bar goes: past its end.
function valueAt(drawing: BarDrawing, plot: BarPlot, group: number, piece: BarPiece): BarValue {
  const text = valueText(drawing, piece.to);
  const middle = middleOf(plot, drawing.slots, group, piece.slot);
  const end = plot.along(piece.to);
  const down = piece.to < 0;
  if (drawing.horizontal) {
    const [x, y] = [end + (down ? -8 : 8), middle + 5];
    return { group, slot: piece.slot, x, y, text, box: valueBox({ x, y, text, anchor: down ? 'end' : 'start' }) };
  }
  const [x, y] = [keepInside(middle, text, [plot.left, plot.w]), end + (down ? 14 : -6)];
  return { group, slot: piece.slot, x, y, text, box: valueBox({ x, y, text, anchor: 'middle' }) };
}

/**
 * The values that show at the ends of the bars. Lying bars have room for every value. Over upright bars a value shows when it touches no other bar and no value of a
 * taller bar, and with many bars only the highest is wanted, unless `labels` asks for all.
 */
export function shownValues(drawing: BarDrawing, plot: BarPlot): BarValue[] {
  if (drawing.labels === 'none') {
    return [];
  }
  const ends = drawing.groups.flatMap(({ pieces }, group) => pieces.filter(({ last }) => last).map((piece) => ({ group, piece })));
  const top = Math.max(...ends.map(({ piece }) => piece.to));
  const everyBar = drawing.horizontal || drawing.labels === 'all' || ends.length <= FEW_BARS;
  const wanted = ends.filter(({ piece }) => everyBar || piece.to === top);
  const placed = wanted.map(({ group, piece }) => ({ ...valueAt(drawing, plot, group, piece), priority: Math.abs(piece.to) }));
  if (drawing.horizontal) {
    return placed;
  }
  const bars = ends.map(({ group, piece }) => ({ group, slot: piece.slot, box: boxOfPiece(drawing, plot, group, { ...piece, from: 0 }) }));
  const free = placed.filter((value) =>
    bars.every(({ group, slot, box }) => (group === value.group && slot === value.slot) || !boxesTouch(box, value.box, 0)),
  );
  const kept = keepValuesClear(free);
  return free.filter((_, k) => kept[k]);
}

/** The text of a reference line: its name and its value. */
export const referenceText = (drawing: BarDrawing, { label, value }: { label: string; value: number }): string =>
  `${label}, ${valueText(drawing, value)}`;

/** Where a note takes hold of a category: in the bar of its series, or else in the one that reaches furthest. Null when the category has no bar. */
export function noteHold(drawing: BarDrawing, note: { label: string; series?: string }): { group: number; piece: BarPiece } | null {
  const group = drawing.groups.findIndex(({ id }) => id === note.label);
  const pieces = drawing.groups[group]?.pieces ?? [];
  const piece = pieces.find(({ key }) => key === note.series) ?? pieces.toSorted((a, b) => b.to - a.to)[0];
  return piece ? { group, piece } : null;
}
