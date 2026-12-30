// The label rules shared by the axis charts, with the date helpers: where labels go, how they are measured, thinned, and moved apart. The drawing functions that
// use them are in chart-parts.axis.tsx, chart-parts.reference.tsx, and chart-parts.annotation.tsx; chart-parts.tsx exports all of them.
import { wrapLabel, GLYPH, VALUE_FONT, VALUE_GLYPH, niceTicks, tickFormat } from '../chart.helpers';
import type { FormatOptions } from '../chart.helpers';
import { LABEL_GAP, boxesTouch } from '../label-boxes';
import type { Box } from '../label-boxes';
import type { Printable } from '../printable';

export type { Box };
export { LABEL_GAP, boxesTouch };

export type Point = readonly [number, number];
export type Path = readonly Point[];
export type Anchor = 'start' | 'middle' | 'end';

export const DAY = 86400000;
export const FONT = 13;

// The item of a list at an index (negative counts from the end), or NaN when there is none: a missing number makes a drawing wrong, never a failure.
export const nth = (list: readonly number[], index: number): number => list.at(index) ?? Number.NaN;

// Reads 2026-10-01 as a UTC time so a label never shifts with the reader's time zone.
export const time = (date: Printable): number => {
  const [y = Number.NaN, m = Number.NaN, d = Number.NaN] = String(date).split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

// Whether every label is a day, written as 2026-10-01.
export const areDays = (labels: readonly (string | undefined)[]): boolean =>
  labels.length > 0 && labels.every((label) => label !== undefined && ISO_DATE.test(label));

// Today as YYYY-MM-DD in UTC, for charts that mark the current date when the page does not pass one.
export const todayString = (): string => new Date().toISOString().slice(0, 10);

// The pixel width of a label in the chart label type.
export const textWidth = (text: Printable, size: number = FONT, glyph: number = GLYPH): number => Math.ceil(String(text).length * size * glyph);
// The glyph width that axis labels are measured with when they are thinned or kept apart. It is wider than the average (GLYPH), because a label such as "May" is
// made of wide letters, and a label measured too narrow touches its neighbour.
export const AXIS_GLYPH = 0.66;

// ---- where labels go ------------------------------------------------------------------------------------------------------------------------------------
// The rules of every chart label: a label never touches another label or a line (it keeps the label gap from both), labels that are too many for their
// room are thinned evenly, and a label that cannot be placed is left out. The value of a label left out stays in the data table of the chart.

// The share of a font size that a label's box reaches above its baseline (the figures and capitals) and below it (the tails of letters).
export const ASCENT = 0.8;
export const DESCENT = 0.25;

export interface LabelBoxOptions {
  x: number;
  y: number;
  text: Printable;
  size?: number;
  anchor?: Anchor;
  glyph?: number;
}

/**
 * The box of a text label, as { x0, y0, x1, y1 }. x is where the text is anchored (`anchor`: start, middle, or end) and y is its baseline.
 * The width is the text length times the glyph width of the label type.
 */
export function labelBox({ x, y, text, size = FONT, anchor = 'start', glyph = GLYPH }: LabelBoxOptions): Box {
  const width = Math.ceil(String(text).length * size * glyph);
  const x0 = anchor === 'end' ? x - width : anchor === 'middle' ? x - width / 2 : x;
  return { x0, y0: y - size * ASCENT, x1: x0 + width, y1: y + Math.ceil(size * DESCENT) };
}

// The box of a value label (an end label, a value above a bar), which is set in the larger, semibold value type.
export const valueBox = ({ x, y, text, anchor }: { x: number; y: number; text: Printable; anchor?: Anchor }): Box =>
  labelBox({ x, y, text, size: VALUE_FONT, glyph: VALUE_GLYPH, anchor });

// Whether the line from [x1, y1] to [x2, y2] comes within `gap` of a box: the line is clipped to the box grown by the gap (Liang-Barsky).
function lineTouchesBox([[x1, y1], [x2, y2]]: readonly [Point, Point], box: Box, gap: number): boolean {
  const dx = x2 - x1;
  const dy = y2 - y1;
  let enter = 0;
  let leave = 1;
  const sides = [
    [-dx, x1 - (box.x0 - gap)],
    [dx, box.x1 + gap - x1],
    [-dy, y1 - (box.y0 - gap)],
    [dy, box.y1 + gap - y1],
  ] as const;
  for (const [move, room] of sides) {
    if (move === 0) {
      if (room <= 0) {
        return false;
      }
    } else {
      const at = room / move;
      if (move < 0) {
        enter = Math.max(enter, at);
      } else {
        leave = Math.min(leave, at);
      }
    }
  }
  return enter < leave;
}

// Whether a path (a list of [x, y] points, joined in order) comes within `gap` of a box.
export function pathTouchesBox(points: Path, box: Box, gap: number = LABEL_GAP): boolean {
  let previous: Point | undefined;
  for (const point of points) {
    if (previous && lineTouchesBox([previous, point], box, gap)) {
      return true;
    }
    previous = point;
  }
  return false;
}

/**
 * How many labels of an axis to skip so that the ones shown never touch: show label i when i % n === 0, with n from here. `widths` are the widths of the
 * labels and `step` is the distance between two neighbours, so a label and the label gap must fit in n slots.
 */
export const thinEvery = (widths: readonly number[], step: number, gap: number = LABEL_GAP): number =>
  Math.max(1, Math.ceil((Math.max(0, ...widths) + gap) / Math.max(1, step)));

/**
 * Which of the label boxes show, in the order they are given (the first has the highest priority): one shows when it touches no label that shows before it,
 * no box in `taken` (labels placed elsewhere), and no path in `paths` (the lines of the chart). The answer is one boolean for each box.
 */
export function keepClear(boxes: readonly Box[], { paths = [], taken = [] }: { paths?: readonly Path[]; taken?: readonly Box[] } = {}): boolean[] {
  const shown = [...taken];
  return boxes.map((box) => {
    const clear = !shown.some((other) => boxesTouch(box, other)) && !paths.some((path) => pathTouchesBox(path, box));
    if (clear) {
      shown.push(box);
    }
    return clear;
  });
}

export interface ValueLabel {
  x: number;
  y: number;
  text: string;
  priority: number;
}

/**
 * Which value labels show, for labels that go over bars: `items` are [{ x, y, text, priority }] (x the center of the text, y its baseline). A label shows when it keeps the
 * label gap from every label of a higher priority that shows, so the value of a bar that would touch a taller bar's value is left out (it stays in the data table).
 * Returns one boolean for each item, in the order of the items.
 */
export function keepValuesClear(items: readonly ValueLabel[]): boolean[] {
  const ranked = items.map((item, i) => ({ item, i })).toSorted((a, b) => b.item.priority - a.item.priority);
  const kept = keepClear(ranked.map(({ item }) => valueBox({ x: item.x, y: item.y, text: item.text, anchor: 'middle' })));
  const shown = Array.from<boolean>({ length: items.length }).fill(false);
  ranked.forEach(({ i }, k) => {
    shown[i] = kept[k] ?? false;
  });
  return shown;
}

// The width of the column that holds the value tick labels at the start of a plot, in px: the widest label at the axis label size and glyph width, and 12 px of margin.
// The labels end 8 px before the plot, so the column is wide enough that none starts before the edge of the drawing.
export const tickColumn = (ticks: readonly number[], format: (v: number) => string): number =>
  Math.ceil(Math.max(...ticks.map((t) => format(t).length)) * FONT * AXIS_GLYPH) + 12;

// The x of a value label centered on `x` that is moved the least so that it stays inside [lo, hi].
export const keepInside = (x: number, text: Printable, [lo, hi]: readonly [number, number]): number => {
  const half = valueBox({ x: 0, y: 0, text, anchor: 'middle' }).x1;
  return Math.min(hi - half, Math.max(lo + half, x));
};

// The share of the width that a column of names takes at most, at the start of the rows of a horizontal chart, and the characters of one line of a name in it at width
// `w`: a wrapped line is never longer than its characters plus 3 (a word that is longer than a line is kept whole), so the lines are measured 3 short.
export const NAME_SHARE = 1 / 3;
export const nameChars = (
  w: number,
  glyph: number,
  { share = NAME_SHARE, min = 6, max = 24 }: { share?: number; min?: number; max?: number } = {},
): number => Math.max(min, Math.min(max, Math.floor((w * share - 12) / glyph) - 3));

/**
 * The clean ticks of a horizontal value axis from `left` to `right` px, from `min` (0 when it is left out) to `max`: about `count` of them, fewer until the labels of
 * neighbouring ticks keep the label gap. `fmt` is the number format of the chart.
 */
export function fitTicks({
  min = 0,
  max,
  left,
  right,
  fmt,
  count,
}: {
  min?: number;
  max: number;
  left: number;
  right: number;
  fmt?: FormatOptions;
  count: number;
}): number[] {
  // niceTicks gives at least three ticks for a count of two or more, the only counts the loop below tries.
  const fits = (ticks: readonly number[]): boolean => {
    const format = tickFormat(ticks, fmt);
    return (
      thinEvery(
        ticks.map((t) => textWidth(format(t), FONT, AXIS_GLYPH)),
        ((right - left) * (nth(ticks, 1) - nth(ticks, 0))) / (nth(ticks, -1) - nth(ticks, 0)),
      ) === 1
    );
  };
  let ticks = niceTicks(min, max, count);
  for (let n = count - 1; n >= 1 && !fits(ticks); n--) {
    ticks = niceTicks(min, max, n);
  }
  return ticks;
}

/**
 * The lines of a category label wrapped to `chars` characters in at most `maxLines` lines, or null when the label does not fit whole: a word longer than a line,
 * or more lines than there are.
 */
export function fitLines(text: Printable, chars: number, maxLines = 2): string[] | null {
  const lines = [''];
  for (const word of String(text).split(/\s+/).filter(Boolean)) {
    const at = lines.length - 1;
    const line = lines[at] ?? '';
    if (word.length > chars) {
      return null;
    }
    if (!line) {
      lines[at] = word;
    } else if (`${line} ${word}`.length <= chars) {
      lines[at] = `${line} ${word}`;
    } else if (lines.length < maxLines) {
      lines.push(word);
    } else {
      return null;
    }
  }
  return lines;
}

/**
 * The lines of a label in `chars` characters and at most `maxLines` lines: the whole label when it fits (fitLines), else the lines cut with an ellipsis so that no
 * line is longer than `chars`.
 */
export function wrapOrCut(text: Printable, chars: number, maxLines = 2): string[] {
  const whole = fitLines(text, chars, maxLines);
  if (whole) {
    return whole;
  }
  return wrapLabel(text, chars, maxLines).map((line) => (line.length > chars ? `${line.slice(0, Math.max(1, chars - 3))}...` : line));
}

/**
 * The pieces of a vertical line at x from y0 to y1 that keep the label gap from every box of a label: [[from, to], ...]. A box the line does not come near does not
 * cut it.
 */
export function clearSpans(x: number, [y0, y1]: readonly [number, number], boxes: readonly Box[], gap: number = LABEL_GAP): [number, number][] {
  const blocked = boxes
    .filter((box) => box.x0 - gap < x && x < box.x1 + gap)
    .map((box): [number, number] => [Math.max(y0, box.y0 - gap), Math.min(y1, box.y1 + gap)])
    .filter(([from, to]) => to > from)
    .toSorted((a, b) => a[0] - b[0]);
  const spans: [number, number][] = [];
  let at = y0;
  for (const [from, to] of blocked) {
    if (from > at) {
      spans.push([at, from]);
    }
    at = Math.max(at, to);
  }
  if (at < y1) {
    spans.push([at, y1]);
  }
  return spans;
}

// The room one line of value type needs, from baseline to baseline: its box and the label gap, so two value labels one row apart never touch.
export const valueRow = Math.ceil(valueBox({ x: 0, y: 0, text: '' }).y1 - valueBox({ x: 0, y: 0, text: '' }).y0) + LABEL_GAP;

/**
 * Moves labels apart along y so that no two are closer than `gap`, and none leaves [lo, hi]. The order of the labels stays the one of their y values.
 * Returns a new list in the order of the input.
 */
export function spreadLabels(ys: readonly number[], { gap, lo, hi }: { gap: number; lo: number; hi: number }): number[] {
  const order = ys.map((_, i) => i).toSorted((a, b) => nth(ys, a) - nth(ys, b));
  const placed = order.map((i) => nth(ys, i));
  const down = (): void =>
    placed.forEach((y, k) => {
      placed[k] = k === 0 ? Math.max(y, lo) : Math.max(y, nth(placed, k - 1) + gap);
    });
  down();
  if (placed.length && nth(placed, -1) > hi) {
    placed[placed.length - 1] = hi;
    for (let k = placed.length - 2; k >= 0; k--) {
      placed[k] = Math.min(nth(placed, k), nth(placed, k + 1) - gap);
    }
    down();
  }
  const out = Array.from<number>({ length: ys.length });
  order.forEach((i, k) => {
    out[i] = nth(placed, k);
  });
  return out;
}
