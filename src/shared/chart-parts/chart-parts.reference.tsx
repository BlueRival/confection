// The reference line of the charts, and the place of its label.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { LABEL_GAP, FONT, ASCENT, DESCENT, boxesTouch, textWidth, labelBox, valueBox, pathTouchesBox, clearSpans } from './chart-parts.labels';
import type { Box, Path, Anchor } from './chart-parts.labels';
import type { Printable } from '../printable';

// The distance between the baselines of the 2 lines of a reference label, in px.
const REFERENCE_STEP = 15;

// A label split into 2 lines at the space that makes the longer line the shortest, or null when it is one word.
function splitInTwo(text: Printable): [string, string] | null {
  const words = String(text).split(/\s+/).filter(Boolean);
  const cuts = words.slice(1).map((_, k): [string, string] => [words.slice(0, k + 1).join(' '), words.slice(k + 1).join(' ')]);
  return cuts.reduce<[string, string] | null>(
    (best, cut) => (best === null || Math.max(cut[0].length, cut[1].length) < Math.max(best[0].length, best[1].length) ? cut : best),
    null,
  );
}

interface LabelPlace {
  x: number;
  y: number;
  lines: readonly string[];
}

export interface ReferenceLabel extends LabelPlace {
  box: Box;
}

const boxesOf = ({ x, y, lines }: LabelPlace): Box[] => lines.map((line, n) => labelBox({ x, y: y + n * REFERENCE_STEP, text: line, anchor: 'end' }));

/**
 * Where the label of a horizontal reference line at y `at` goes, from x `from` to `to`: above the line at the label gap, ending at the end of the line; else
 * below it; else moved along the line, a fifth of its width at a time and then 10 px at a time, until no path of `avoid` (the lines of the chart) and no box of `taken`
 * (other labels, marks) comes within the label gap. When no place along the line is clear for the label on one line, the same places are tried for the label split
 * into 2 lines. With no clear place it is above the line at its end, on one line.
 * Returns { x, y, box, lines } for a text anchored at its end: `y` is the baseline of its first line, and `lines` are its lines.
 */
export function referenceLabelAt({
  at,
  from,
  to,
  text,
  avoid = [],
  taken = [],
}: {
  at: number;
  from: number;
  to: number;
  text: Printable;
  avoid?: readonly Path[];
  taken?: readonly Box[];
}): ReferenceLabel {
  const lift = LABEL_GAP + Math.ceil(FONT * DESCENT);
  const drop = LABEL_GAP + Math.ceil(FONT * ASCENT);
  const split = splitInTwo(text);
  const shapes = [[String(text)], ...(split ? [split] : [])].map((lines): LabelPlace[] => {
    const width = Math.max(...lines.map((line) => labelBox({ x: 0, y: 0, text: line }).x1));
    // The label at the end of the line is always tried, above and below, even when it is longer than the line; the places along the line must keep it inside.
    const fifths = Array.from({ length: 6 }, (_, n) => (n * Math.max(width, to - from)) / 5);
    // After the fifths, every 10 px along the line, so a label finds a gap between marks that a fifth step steps over.
    const fine = Array.from({ length: Math.max(0, Math.floor((to - from - width) / 10)) + 1 }, (_, n) => n * 10);
    const ys = [at - lift - (lines.length - 1) * REFERENCE_STEP, at + drop];
    const shifts = [...fifths, ...fine].filter((shift, n) => !n || to - shift - width >= from);
    return shifts.flatMap((shift) => ys.map((y) => ({ x: to - shift, y, lines })));
  });
  const clear = (place: LabelPlace): boolean =>
    boxesOf(place).every((box) => !avoid.some((path) => pathTouchesBox(path, box)) && !taken.some((other) => boxesTouch(box, other)));
  // The first place tried (the label on one line, at the end of the line, above it) is the one used when none is clear.
  const { x, y, lines } = shapes.flat().find(clear) ?? { x: to, y: at - lift, lines: [String(text)] };
  const boxes = boxesOf({ x, y, lines });
  return { x, y, lines, box: { x0: Math.min(...boxes.map((b) => b.x0)), y0: boxes[0]?.y0 ?? Number.NaN, x1: x, y1: boxes.at(-1)?.y1 ?? Number.NaN } };
}

export interface LabelBoxesOptions {
  values?: readonly { x: number; y: number; text: Printable }[];
  references?: readonly { at: number; from: number; to: number; text: Printable }[];
  marks?: readonly Box[];
  avoid?: readonly Path[];
}

/**
 * The boxes that the annotations of a chart keep clear of: its value labels, as [{ x, y, text }] (x the center of the text, y its baseline), and its horizontal
 * reference lines, as [{ at, from, to, text }]: each line itself, as a box with no height, and its label where referenceLine draws it when it is given `marks` as its
 * `taken`, and `avoid`: the boxes of the marks of the chart, such as its bars, and its lines.
 */
export function labelBoxes({ values = [], references = [], marks = [], avoid = [] }: LabelBoxesOptions): Box[] {
  return [
    ...values.map(({ x, y, text }) => valueBox({ x, y, text, anchor: 'middle' })),
    ...references.flatMap(({ at, from, to, text }) => {
      const pos = Math.round(at) + 0.5;
      return [{ x0: from, y0: pos, x1: to, y1: pos }, referenceLabelAt({ at: pos, from, to, text, avoid, taken: marks }).box];
    }),
  ];
}

export interface ReferenceLineOptions {
  axis?: 'x' | 'y';
  at: number;
  from: number;
  to: number;
  label?: string;
  variant?: string;
  bounds?: readonly [number, number];
  avoid?: readonly Path[];
  taken?: readonly Box[];
}

// The horizontal line and its label.
function horizontalLine({ at, from, to, label = '', variant = 'target', avoid = [], taken = [] }: ReferenceLineOptions): VNode {
  const lineCls = `cf-reference-line__line cf-reference-line__line--${variant}`;
  const pos = Math.round(at) + 0.5;
  const place = label ? referenceLabelAt({ at: pos, from, to, text: label, avoid, taken }) : null;
  return (
    <g class="cf-reference-line" part="reference-line">
      <line class={lineCls} x1={from} x2={to} y1={pos} y2={pos}></line>
      {place ? (
        <text class="cf-reference-line__label" x={place.x} y={place.y} text-anchor="end">
          {place.lines.length > 1
            ? place.lines.map((line, n) => (
                <tspan x={place.x} dy={n ? REFERENCE_STEP : 0}>
                  {line}
                </tspan>
              ))
            : label}
        </text>
      ) : null}
    </g>
  );
}

export interface VerticalLabel {
  x: number;
  y: number;
  anchor: Anchor;
  box: Box;
}

/**
 * Where the label of a vertical reference line at x `at` goes: above the top of the line, `from`, right of it, or left of it when only that side is inside `bounds`
 * and clear of the boxes in `taken`.
 */
export function verticalLabelAt({
  at,
  from,
  label = '',
  bounds = [-Infinity, Infinity],
  taken = [],
}: Pick<ReferenceLineOptions, 'at' | 'from' | 'label' | 'bounds' | 'taken'>): VerticalLabel {
  const [min, max] = bounds;
  const pos = Math.round(at) + 0.5;
  const width = textWidth(label);
  const y = from - 8;
  const placeAt = (anchor: Anchor): VerticalLabel => {
    const x = anchor === 'end' ? pos - 6 : pos + 6;
    return { x, y, anchor, box: labelBox({ x, y, text: label, anchor }) };
  };
  const [start, end] = [placeAt('start'), placeAt('end')];
  const fits = ({ anchor, x, box }: VerticalLabel): boolean =>
    (anchor === 'end' ? x - width >= min : x + width <= max) && !taken.some((other) => boxesTouch(box, other));
  return [start, end].find(fits) ?? (pos + 6 + width > max ? end : start);
}

// The vertical line and its label, or its chip when the variant is today.
function verticalLine({ at, from, to, label = '', variant = 'target', bounds, taken = [] }: ReferenceLineOptions): VNode {
  const lineCls = `cf-reference-line__line cf-reference-line__line--${variant}`;
  const pos = Math.round(at) + 0.5;
  const [min, max] = bounds ?? [-Infinity, Infinity];
  const pieces = clearSpans(pos, [from, to], taken).map(([y1, y2]) => <line class={lineCls} x1={pos} x2={pos} y1={y1} y2={y2}></line>);
  if (variant === 'today') {
    const w = textWidth(label) + 16;
    const x = Math.max(min, Math.min(max - w, pos - w / 2));
    return (
      <g class="cf-reference-line" part="reference-line">
        {pieces}
        <rect class="cf-reference-line__chip" x={x} y={from - 22} width={w} height="20" rx="4"></rect>
        <text class="cf-reference-line__chip-text" x={x + w / 2} y={from - 12} dy="0.32em" text-anchor="middle">
          {label}
        </text>
      </g>
    );
  }
  const place = verticalLabelAt({ at, from, label, bounds, taken });
  return (
    <g class="cf-reference-line" part="reference-line">
      {pieces}
      {label ? (
        <text class="cf-reference-line__label" x={place.x} y={place.y} text-anchor={place.anchor}>
          {label}
        </text>
      ) : null}
    </g>
  );
}

/**
 * A reference line across the plot.
 * axis 'y': a horizontal line at pixel `at`, from pixel `from` to `to` along x; the label sits at the end, clear of the line and of the paths in `avoid`.
 * axis 'x': a vertical line at pixel `at`, from pixel `from` to `to` along y; the label sits above the top, at the side of the line that is clear of the boxes in `taken`.
 * variant: 'target' (solid line), 'threshold' (dashed line), 'today' (heavier line with a labelled chip above the plot). A vertical line stops short of every box in
 * `taken`, at the label gap, so it never runs through a label.
 * bounds: [min, max] pixels along the label's axis, so a chip never leaves the chart.
 * avoid: the other lines of the chart, each a list of [x, y] points, and taken: the boxes of its other labels, that the label of a line keeps the label gap from.
 */
export function referenceLine(options: ReferenceLineOptions): VNode {
  return (options.axis ?? 'y') === 'y' ? horizontalLine(options) : verticalLine(options);
}
