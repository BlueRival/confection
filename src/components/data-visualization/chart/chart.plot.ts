// Where a chart draws: the ends of its plot, its value axis, the middle of each label of the data, and the room for the labels at the ends of its lines.
import { GLYPH, VALUE_FONT, VALUE_GLYPH, bandScale, linearScale, niceTicks, tickFormat, wrapLabel } from '../../../shared/chart.helpers';
import {
  AXIS_GLYPH,
  FONT,
  NAME_SHARE,
  categoryAxis,
  dateAxisLabels,
  fitTicks,
  nameChars,
  spreadLabels,
  textWidth,
  thinEvery,
  tickColumn,
  valueBox,
  valueRow,
  wrapOrCut,
} from '../../../shared/chart-parts/chart-parts';
import type { AxisNames } from '../../../shared/chart-parts/chart-parts.axis';
import { DAY, areDays, nth, time } from '../../../shared/chart-parts/chart-parts.labels';
import { areDates, numbersIn, valueText } from './chart.data';
import type { BarPlot, ChartGroup, Drawing, LinePlot, TraceEnd } from './chart.types';

// The space between two bars of a category, and between two pieces of a bar, in px.
export const GAP = 2;
const MAX_MARK = 24;
// The least width of one of several bars that lie side by side, so the value at its end has a line of its own.
const MIN_LYING = 16;
// The part of a category that its bars take.
const FILLED = 0.7;
const ROWS: { readonly [size: string]: number | undefined; readonly md: number } = { sm: 36, md: 44, lg: 52 };
const TOP = 24;
const LINE_TOP = 16;
const LINE_BOTTOM = 32;
const LYING_TOP = 8;
const LYING_AXIS = 30;
// The height of the row above lying bars that holds the label of one reference line.
export const REFERENCE_ROW = 18;
// The least room at the right of a plot of lines.
const MIN_END = 48;
// The distance from the end of a line to its label.
const END_GAP = 12;
// The distance between the baselines of the 2 lines of the name at the end of a band, in px.
export const NAME_LINE = 15.6;

/** The height of one category of lying bars: the height that the size asks for, or what the values of its bars need. */
export const rowOf = (size: string, slots: number): number => Math.max(ROWS[size] ?? ROWS.md, slots > 1 ? (slots * (MIN_LYING + GAP)) / FILLED : 0);

const barWidth = (band: number, slots: number): number => Math.max(GAP, Math.min(MAX_MARK, (band * FILLED - (slots - 1) * GAP) / slots));

// The values that the axis has to reach.
const reached = ({ groups, traces, references }: Drawing): number[] => [
  ...groups.flatMap(({ pieces }) => pieces.map(({ to }) => to)),
  ...traces.flatMap(({ highs }) => numbersIn(highs)),
  ...references.map(({ value }) => value),
];

/** Whether the size of a mark stands for its value, as it does for a bar and an area. The value axis of such a chart holds zero. */
export const standsForValue = ({ groups, traces }: Pick<Drawing, 'groups' | 'traces'>): boolean =>
  groups.some(({ pieces }) => pieces.length > 0) || traces.some(({ part }) => part.type === 'area');

export interface AxisEnds {
  min?: number;
  max?: number;
}

const known = (end: number | undefined): end is number => typeof end === 'number' && Number.isFinite(end);

/** The ends that the page fixed. An end that would cut zero out of an axis that has to hold it does not count. */
export function fixedEnds({ min, max, zero }: AxisEnds & { zero: boolean }): AxisEnds {
  return { ...(known(min) && !(zero && min > 0) ? { min } : {}), ...(known(max) && !(zero && max < 0) ? { max } : {}) };
}

interface ValueAxis {
  ticks: number[];
  ends: [number, number];
}

// Keeps the ticks between the fixed ends. A fixed end is the end of the axis itself. One number alone gives no scale.
function between(ticks: readonly number[], { min, max }: AxisEnds): ValueAxis {
  const inside = ticks.filter((t) => t >= (min ?? -Infinity) && t <= (max ?? Infinity));
  const ends: [number, number] = [min ?? nth(ticks, 0), max ?? nth(ticks, -1)];
  return { ticks: inside.length < 2 ? ends : inside, ends };
}

// The lowest and the highest value of the axis. An axis of lines may start above zero. It starts at zero when the lowest value is a small share of the highest.
function rangeOf(drawing: Drawing): { lo: number; hi: number; fixed: AxisEnds } {
  const zero = standsForValue(drawing);
  const fixed = fixedEnds({ min: drawing.min, max: drawing.max, zero });
  const values = zero ? [0, ...reached(drawing)] : reached(drawing);
  const lowest = fixed.min ?? Math.min(...values);
  const hi = fixed.max ?? Math.max(...values);
  const lo = fixed.min === undefined && lowest >= 0 && lowest <= 0.4 * hi ? 0 : lowest;
  return { lo, hi: hi <= lo ? lo + 1 : hi, fixed };
}

function valueAxis(drawing: Drawing): ValueAxis {
  const { lo, hi, fixed } = rangeOf(drawing);
  return between(niceTicks(lo, hi, Math.max(2, Math.round(drawing.height / 64))), fixed);
}

// The scale of the value axis. A value past a fixed end is drawn at the edge of the plot.
function clamped([lo, hi]: readonly [number, number], range: readonly [number, number]): (v: number) => number {
  const scale = linearScale([lo, hi], range);
  return (v) => scale(Math.min(hi, Math.max(lo, v)));
}

type EndText = Pick<TraceEnd, 'part' | 'lines' | 'named'> & { group: number; value: number; low: number };

/**
 * What stands at the end of each line and area in a drawing `w` wide: its last value, or in a stack the name of the band, in at most 2 lines and a third of the width.
 * A plan has no label.
 */
function endTexts(drawing: Drawing, w: number): EndText[] {
  const chars = Math.max(4, Math.floor((w * NAME_SHARE - 16) / (FONT * AXIS_GLYPH)));
  return drawing.traces.flatMap(({ part, highs, lows }) => {
    const group = highs.findLastIndex((v) => v !== null);
    const value = highs[group];
    if (part.plan || typeof value !== 'number') {
      return [];
    }
    const lines = part.stacked ? wrapOrCut(part.label, chars, 2) : [valueText(drawing, value, true)];
    return [{ part, group, value, low: nth(lows, group), lines, named: part.stacked }];
  });
}

const widthOfEnd = ({ lines, named }: Pick<TraceEnd, 'lines' | 'named'>): number =>
  Math.max(...lines.map((line) => line.length)) * (named ? FONT * AXIS_GLYPH : VALUE_FONT * VALUE_GLYPH);

const widestEnd = (texts: readonly EndText[]): number => Math.ceil(Math.max(0, ...texts.map(widthOfEnd)));

/**
 * The y of the labels at the ends of the lines, moved apart so that no two touch and none leaves [lo, hi]. `ys` are the middles of the first lines and `rows` the number
 * of lines of each label: a label of 2 lines takes a line more room below its first. The labels keep the order of their ends.
 */
export function spreadEnds(ys: readonly number[], rows: readonly number[], { lo, hi }: { lo: number; hi: number }): number[] {
  const order = ys.map((_, i) => i).toSorted((a, b) => nth(ys, a) - nth(ys, b));
  let room = 0;
  const above = order.map((i) => {
    const before = room;
    room += (nth(rows, i) - 1) * NAME_LINE;
    return before;
  });
  // A label wanted closer to the one above than its extra room allows is wanted at that one's place: the order of the labels stays.
  let highest = -Infinity;
  const wanted = order.map((i, k) => {
    highest = Math.max(nth(ys, i) - nth(above, k), highest);
    return highest;
  });
  const moved = spreadLabels(wanted, { gap: valueRow, lo, hi: hi - room });
  const placed = new Map(order.map((i, k) => [i, nth(moved, k) + nth(above, k)]));
  return ys.map((_, i) => placed.get(i) ?? Number.NaN);
}

interface EndPlaces {
  xs: readonly number[];
  along: (v: number) => number;
  lo: number;
  hi: number;
  gap?: number;
}

function endsAt(texts: readonly EndText[], { xs, along, lo, hi, gap = END_GAP }: EndPlaces): TraceEnd[] {
  const ys = texts.map(({ value, low, lines, named }) =>
    named ? (along(value) + along(low)) / 2 - ((lines.length - 1) * NAME_LINE) / 2 : along(value),
  );
  const labelYs = spreadEnds(
    ys,
    texts.map(({ lines }) => lines.length),
    { lo, hi },
  );
  return texts.map(({ part, lines, named, group }, i) => {
    const x = nth(xs, group);
    return { part, lines, named, x, y: nth(ys, i), labelX: x + gap, labelY: nth(labelYs, i) };
  });
}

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

/** The plot of upright bars, and of the lines over them. It is taller than `drawing.height` by what the names of the categories need beyond the usual room. */
export function uprightPlot(drawing: Drawing, w: number): BarPlot {
  const { groups, slots, fmt } = drawing;
  const days = areDates(groups);
  const labels = groups.map(({ name }) => name);
  const { ticks, ends } = valueAxis(drawing);
  const fmtTick = tickFormat(ticks, fmt);
  const texts = endTexts(drawing, w);
  const right = texts.length > 0 ? w - widestEnd(texts) - 14 : w - 4;
  const axis = categoryAxis(days ? labels.map(() => '') : labels, { left: tickColumn(ticks, fmtTick), right, w, padding: 1 - FILLED });
  // The value of a bar below zero is under it, which needs room above the names.
  const negative = drawing.labels !== 'none' && nth(ends, 0) < 0;
  const usual = negative ? 64 : 48;
  const bottom = Math.max(usual, axis.names.depth + (negative ? 16 : 0) + 8);
  const h = drawing.height + bottom - usual;
  const base = h - bottom;
  const along = clamped(ends, [base, TOP]);
  const mark = barWidth(axis.x.band, slots);
  const xs = groups.map((_, i) => axis.x.center(i));
  const gap = Math.max(END_GAP, (slots * mark + (slots - 1) * GAP) / 2 + 8);
  return {
    w,
    h,
    left: axis.left,
    right: texts.length > 0 ? right : w,
    top: TOP,
    base,
    along,
    ticks,
    fmtTick,
    xs,
    ends: endsAt(texts, { xs, along, lo: TOP, hi: base, gap }),
    band: axis.x,
    mark,
    names: days ? dayNames(labels, axis.x, axis.names.depth) : axis.names,
    nameY: base + (negative ? 38 : 22),
  };
}

/** The height of a drawing of lying bars: a row for each category, the axis, and a line above the plot for the label of each reference line. */
export const lyingHeight = ({ groups, references, row }: Pick<Drawing, 'groups' | 'references' | 'row'>): number =>
  LYING_TOP + references.length * REFERENCE_ROW + groups.length * row + LYING_AXIS;

// The value axis of lying bars from `left` to `w`, with room for the values at both ends of the bars.
function lyingAxis(drawing: Drawing, left: number, w: number): ValueAxis & { from: number; to: number } {
  const { lo, hi, fixed } = rangeOf(drawing);
  const values = [0, ...reached(drawing)];
  const widest = drawing.labels === 'none' ? 0 : Math.max(...values.map((v) => valueBox({ x: 0, y: 0, text: valueText(drawing, v, true) }).x1)) + 12;
  const [from, to] = [left + (lo < 0 ? widest : 0), w - Math.max(24, widest)];
  const count = Math.max(2, Math.round((to - from) / 90));
  return { ...between(fitTicks({ min: lo, max: hi, left: from, right: to, fmt: drawing.fmt, count }), fixed), from, to };
}

/** The plot of lying bars, with the names of the categories at the left. */
export function lyingPlot(drawing: Drawing, w: number): BarPlot {
  const { groups, row, references, fmt } = drawing;
  const glyph = FONT * GLYPH;
  const chars = nameChars(w, glyph, { share: 0.5 });
  const lines = groups.map(({ name }) => wrapLabel(name, chars));
  const left = Math.ceil(Math.max(...lines.flat().map((line) => line.length)) * glyph) + 12;
  const { ticks, ends, from, to } = lyingAxis(drawing, left, w);
  const top = LYING_TOP + references.length * REFERENCE_ROW;
  const base = top + groups.length * row;
  return {
    w,
    h: base + LYING_AXIS,
    left,
    right: w,
    top,
    base,
    along: clamped(ends, [from, to]),
    ticks,
    fmtTick: tickFormat(ticks, fmt),
    xs: [],
    ends: [],
    band: bandScale(groups.length, [top, base]),
    mark: barWidth(row, drawing.slots),
    names: { turned: false, every: 1, lines, xs: groups.map(() => left - 10), depth: 0, reach: 0 },
    nameY: base + 18,
  };
}

/** The place of each label along the axis: its time when every label is a day, so a missing day leaves a gap, or else one step for each label. */
export const placesOf = (groups: readonly Pick<ChartGroup, 'id'>[]): number[] =>
  areDays(groups.map(({ id }) => id)) ? groups.map(({ id }) => time(id)) : groups.map((_, i) => i * DAY);

/** The scale of places from the first at `from` to the last at `to`. */
export function placeScale(places: readonly number[], from: number, to: number): (place: number) => number {
  const [first, last] = [nth(places, 0), nth(places, -1)];
  return (place) => from + ((place - first) / (last - first || 1)) * (to - from);
}

/** The plot of lines and areas without bars, or null when no row has a value. */
export function linePlot(drawing: Drawing, w: number): LinePlot | null {
  const { groups, height: h, fmt } = drawing;
  if (groups.length === 0 || drawing.traces.every(({ highs }) => numbersIn(highs).length === 0)) {
    return null;
  }
  const { ticks, ends } = valueAxis(drawing);
  const fmtTick = tickFormat(ticks, fmt);
  const texts = endTexts(drawing, w);
  const left = tickColumn(ticks, fmtTick);
  const right = w - Math.max(MIN_END, widestEnd(texts) + 20);
  const base = h - LINE_BOTTOM;
  const along = clamped(ends, [base, LINE_TOP]);
  const places = placesOf(groups);
  const x = placeScale(places, left + 8, right);
  const names = new Map(places.map((place, i) => [place, groups[i]?.name ?? '']));
  const xs = places.map(x);
  return {
    w,
    h,
    left,
    right: right + 8,
    top: LINE_TOP,
    base,
    along,
    ticks,
    fmtTick,
    xs,
    ends: endsAt(texts, { xs, along, lo: LINE_TOP, hi: base }),
    dates: dateAxisLabels({ ts: places, room: right - left, x, text: (place) => names.get(place) ?? '', start: left, y: base + 20 }),
  };
}
