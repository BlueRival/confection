// The axes of the charts: the names under the bars of a category axis, the labels of an axis of dates, the end labels of lines, and the grid keyboard movement.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { bandScale } from '../chart.helpers';
import type { BandScale } from '../chart.helpers';
import { LABEL_GAP, FONT, AXIS_GLYPH, ASCENT, DESCENT, DAY, nth, textWidth, labelBox, keepClear, fitLines } from './chart-parts.labels';
import type { Anchor } from './chart-parts.labels';
import type { Printable } from '../printable';

// The distance from the axis line to the first baseline of the labels under it, in px.
const BASELINE = 22;
// The slant of a turned label: 45 degrees.
const SLANT = Math.SQRT1_2;

export interface AxisLabelOptions {
  size?: number;
  glyph?: number;
  maxLines?: number;
  first?: number;
  bounds?: readonly [number, number];
  lineHeight?: number;
}

export interface AxisNames {
  turned: boolean;
  every: number;
  lines: (string[] | null)[];
  xs: number[];
  depth: number;
  reach: number;
}

/**
 * The names of the bars of a category axis, one slot (`band` px) for each, the first centered at `first`. A category axis names every bar. Each name is wrapped to up
 * to `maxLines` lines under its bar, when every name fits whole in its slot less the label gap. When one is still too wide, every name turns 45 degrees (one line,
 * ending under its bar). A name near the edge of the drawing (`bounds`, [min, max] x) is moved in until it is inside. Only when even turned names are closer than the
 * label gap are the names that show every nth, the first among them.
 * Returns { turned, every, lines, xs, depth, reach }: for each name the lines it shows and the x it is centered on (the x its text ends at, when turned), null lines for
 * each that does not show; `depth`, the room from the axis line to the bottom of the names; and `reach`, how far the turned names go past the left bound, in px.
 */
export function axisLabels(
  texts: readonly Printable[],
  band: number,
  { size = FONT, glyph = AXIS_GLYPH, maxLines = 2, first = band / 2, bounds = [-Infinity, Infinity], lineHeight = 15.6 }: AxisLabelOptions = {},
): AxisNames {
  const per = size * glyph;
  const wide = (lines: readonly string[]): number => Math.ceil(Math.max(...lines.map((line) => line.length)) * per);
  const wrapped = texts.map((text) => fitLines(text, Math.floor((band - LABEL_GAP) / per), maxLines));
  const whole = wrapped.filter((lines): lines is string[] => lines !== null);
  if (whole.length === wrapped.length) {
    const centerOf = (i: number, lines: readonly string[]): number =>
      Math.min(bounds[1] - wide(lines) / 2, Math.max(bounds[0] + wide(lines) / 2, first + i * band));
    const rows = Math.max(1, ...whole.map((lines) => lines.length));
    return {
      turned: false,
      every: 1,
      lines: whole,
      xs: whole.map((lines, i) => centerOf(i, lines)),
      depth: BASELINE + (rows - 1) * lineHeight + Math.ceil(size * DESCENT),
      reach: 0,
    };
  }
  // The slanted names end a little right of their bar's center, so the middle of their last letter is under the bar.
  const every = Math.max(1, Math.ceil((size * (ASCENT + DESCENT) + LABEL_GAP) / (band * SLANT)));
  const shown = texts.map((text, i): string[] | null => (i % every ? null : [String(text)]));
  const xs = texts.map((_, i) => first + i * band + 4);
  const reach = Math.max(0, ...shown.map((lines, i) => (lines ? bounds[0] - (nth(xs, i) - wide(lines) * SLANT - size * ASCENT * SLANT) : 0)));
  const longest = Math.max(...shown.filter((lines): lines is string[] => lines !== null).map(wide));
  return { turned: true, every, lines: shown, xs, depth: BASELINE + Math.ceil(longest * SLANT) + Math.ceil(size * DESCENT * SLANT), reach };
}

/**
 * The category axis of a plot of bars from `left` to `right` px (inside a drawing `w` wide): the band scale of the bars and the names under them (axisLabels). Names
 * that turn reach left of the first bar, so the plot starts further right, by the reach, until the first name is inside the drawing. Returns { left, x, names }: where
 * the plot starts, the band scale, and what axisLabels gave. The other options are those of axisLabels.
 */
export function categoryAxis(
  texts: readonly Printable[],
  { left, right, w, padding, ...options }: { left: number; right: number; w: number; padding?: number } & AxisLabelOptions,
): { left: number; x: BandScale; names: AxisNames } {
  const scaleAt = (start: number): BandScale => bandScale(texts.length, [start, right], { padding });
  const namesAt = (scale: BandScale): AxisNames => axisLabels(texts, scale.band, { first: scale.center(0), bounds: [0, w], ...options });
  let start = left;
  let x = scaleAt(start);
  let names = namesAt(x);
  // A turned name never turns back, so the plot only narrows: a few steps reach the fixed point.
  for (let step = 0; step < 4 && names.reach > 0; step++) {
    start += Math.ceil(names.reach);
    x = scaleAt(start);
    names = namesAt(x);
  }
  return { left: start, x, names };
}

/**
 * The text of one name of a category axis under a plot, at x with its first baseline at y: `lines` is what axisLabels gave for it, or null for a name that is left out
 * (then there is no text). A level name is centered on x; a `turned` name ends at x and is turned 45 degrees about (x, y). `lineHeight` is the distance between
 * two lines, in px.
 */
export function categoryText({
  lines,
  x,
  y,
  active = false,
  lineHeight = 15.6,
  turned = false,
}: {
  lines: readonly string[] | null;
  x: number;
  y: number;
  active?: boolean;
  lineHeight?: number;
  turned?: boolean;
}): VNode | null {
  if (!lines) {
    return null;
  }
  const cls = `cf-chart-axis__category ${active ? 'cf-chart-axis__category--active' : ''}`;
  if (turned) {
    return (
      <text class={cls} x={x} y={y} text-anchor="end" transform={`rotate(-45 ${x} ${y})`} pointer-events="none">
        {lines[0]}
      </text>
    );
  }
  return (
    <text class={cls} x={x} y={y} text-anchor="middle" pointer-events="none">
      {lines.map((line, n) => (
        <tspan x={x} dy={n ? lineHeight : 0}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

export interface DateLabel {
  text: string;
  x: number;
  anchor: Anchor;
}

/**
 * The labels of an ordered axis of dates (an axis whose labels are in an order, so a label may be left out): [{ text, x, anchor }]. About one label for each 80 px of
 * `room` is wanted, evenly, and the last date always is. The first label and the last label always show; of the others, one shows when it keeps the label gap from the
 * labels that show before it. `ts` are the times in order, `x` gives the pixel of a time and `text` the label of a time, `start` is where the axis starts, and `y` the
 * baseline of the labels. The first label starts at the start of the axis when centering it would reach under the tick labels of the value axis.
 */
export function dateAxisLabels({
  ts,
  room,
  x,
  text,
  start,
  y,
  size = FONT,
}: {
  ts: readonly number[];
  room: number;
  x: (t: number) => number;
  text: (t: number) => string;
  start: number;
  y: number;
  size?: number;
}): DateLabel[] {
  const last = nth(ts, -1);
  const every = Math.ceil(((last - nth(ts, 0)) / DAY + 1) / Math.max(2, Math.floor(room / 80)));
  const wanted = ts.filter((_, i) => i % every === 0);
  if (wanted.at(-1) !== last) {
    wanted.push(last);
  }
  const placed = wanted.map((t): DateLabel => {
    const label = text(t);
    const edge = x(t) - textWidth(label, size, AXIS_GLYPH) / 2 < start + LABEL_GAP / 2;
    return { text: label, x: edge ? start : x(t), anchor: edge ? 'start' : 'middle' };
  });
  const priority = [0, placed.length - 1, ...placed.slice(1, -1).map((_, i) => i + 1)].filter((n, k, all) => all.indexOf(n) === k);
  const kept = keepClear(
    priority.map((n) => labelBox({ x: placed[n]?.x ?? Number.NaN, y, text: placed[n]?.text, size, glyph: AXIS_GLYPH, anchor: placed[n]?.anchor })),
  );
  const show = new Set(priority.filter((_, k) => kept[k]));
  return placed.filter((_, n) => show.has(n));
}

/**
 * The end label of a line: the text right of the line's end at (x, y), at `labelY` when it was moved apart from other end labels, with a short leader from
 * the end to the label when it moved, so the label is joined to its line.
 */
export function endLabel({
  x,
  y,
  labelY,
  text,
  offset = 12,
  className = 'cf-chart-axis__value',
}: {
  x: number;
  y: number;
  labelY: number;
  text: string;
  offset?: number;
  className?: string;
}): VNode[] {
  const moved = Math.abs(labelY - y) > 1;
  return [
    moved ? <path class="cf-chart-axis__leader" d={`M${x + 6},${y}L${x + offset - 3},${labelY}`}></path> : null,
    <text class={className} x={x + offset} y={labelY} dy="0.32em" pointer-events="none">
      {text}
    </text>,
  ].filter((node): node is VNode => node !== null);
}

// Moves through a rows-by-columns grid with the arrow keys, Home and End (Control with Home or End goes to the first or
// last cell). Returns the new index, -1 for Escape, or undefined when the key is not a grid key. Without an active cell, Escape is left for the dialog
// around the chart. The edges do not wrap.
export function gridIndex(event: Pick<KeyboardEvent, 'key' | 'ctrlKey' | 'metaKey'>, active: number, rows: number, cols: number): number | undefined {
  // Every caller draws a grid only when it has a row and a column.
  const at = active < 0 ? 0 : active;
  const r = Math.floor(at / cols);
  const c = at % cols;
  const to = (rr: number, cc: number): number => Math.max(0, Math.min(rows - 1, rr)) * cols + Math.max(0, Math.min(cols - 1, cc));
  switch (event.key) {
    case 'ArrowRight':
      return active < 0 ? 0 : to(r, c + 1);
    case 'ArrowLeft':
      return active < 0 ? 0 : to(r, c - 1);
    case 'ArrowDown':
      return active < 0 ? 0 : to(r + 1, c);
    case 'ArrowUp':
      return active < 0 ? 0 : to(r - 1, c);
    case 'Home':
      return event.ctrlKey || event.metaKey ? 0 : to(r, 0);
    case 'End':
      return event.ctrlKey || event.metaKey ? rows * cols - 1 : to(r, cols - 1);
    case 'Escape':
      return active < 0 ? undefined : -1;
    default:
      return undefined;
  }
}
