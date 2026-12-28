// The annotation of the charts: a text label attached to a point, and the place of its box.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { boxesTouch, textWidth, fitLines, pathTouchesBox } from './chart-parts.labels';
import type { Box, Path } from './chart-parts.labels';

type Mark = readonly [number, number, number];
type Bounds = readonly [number, number, number, number];

// How many boxes a box of w by h at { cf, by } comes within the label gap of: the square around each mark, that is the ring around the point (x, y) and the marks to
// avoid ([x, y, radius]), and the boxes taken by other labels. A box of `labels` that the leader from the point to the box would cross counts too. Marks are measured as squares, the way the labels of a reference line measure them. Returns the function of
// the place of the box.
const coverage = ({
  x,
  y,
  w,
  h: height,
  ring,
  avoid,
  taken,
  labels,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  ring: number;
  avoid: readonly Mark[];
  taken: readonly Box[];
  labels: readonly Box[];
}): ((place: { cf: number; by: number }) => number) => {
  const marks = [[x, y, ring] as const, ...avoid].map(([mx, my, radius]): Box => ({
    x0: mx - radius,
    y0: my - radius,
    x1: mx + radius,
    y1: my + radius,
  }));
  return ({ cf, by }) => {
    const leader: Path = [
      [x, y],
      [Math.max(cf, Math.min(cf + w, x)), Math.max(by, Math.min(by + height, y))],
    ];
    const covered = [...marks, ...taken].filter((box) => boxesTouch({ x0: cf, y0: by, x1: cf + w, y1: by + height }, box));
    return covered.length + labels.filter((box) => pathTouchesBox(leader, box, 0)).length;
  };
};

export interface PlaceOptions {
  x: number;
  y: number;
  w: number;
  h: number;
  bounds: Bounds;
  ring: number;
  avoid?: readonly Mark[];
  taken?: readonly Box[];
  labels?: readonly Box[];
}

export interface AnnotationPlace {
  side: string;
  cf: number;
  by: number;
  fits: boolean;
  inside: boolean;
  covers: number;
}

/**
 * Where the box of an annotation goes: the first side of the point (x, y) that has room, tried in this order: right, left, above, below. The box is w by h.
 * A side has room when the box stays inside bounds, [x0, y0, x1, y1], and keeps the label gap from the point (a ring of that radius), from every mark to avoid, each
 * [x, y, radius], and from every box in `taken` (the labels of the chart).
 * The answer says whether the side has room (fits), whether the box is inside the bounds, and how many marks and boxes it covers. When no side has room, it is the side
 * inside the bounds that covers the fewest, and the right side when none is inside.
 */
export function annotationPlace({ x, y, w, h: height, bounds, ring, avoid = [], taken = [], labels = [] }: PlaceOptions): AnnotationPlace {
  const [x0, y0, x1, y1] = bounds;
  const gap = 22;
  const withinX = (v: number): number => Math.max(x0, Math.min(x1 - w, v));
  const withinY = (v: number): number => Math.max(y0, Math.min(y1 - height, v));
  const right = { side: 'right', cf: x + gap, by: withinY(y - height / 2) };
  const sides = [
    right,
    { side: 'left', cf: x - gap - w, by: withinY(y - height / 2) },
    { side: 'above', cf: withinX(x - w / 2), by: y - gap - height },
    { side: 'below', cf: withinX(x - w / 2), by: y + gap },
  ];
  const inside = ({ cf, by }: { cf: number; by: number }): boolean => cf >= x0 && by >= y0 && cf + w <= x1 && by + height <= y1;
  const covered = coverage({ x, y, w, h: height, ring, avoid, taken, labels });
  const fitting = sides.find((one) => inside(one) && covered(one) === 0);
  const least =
    sides.filter(inside).reduce<typeof right | null>((best, one) => (best === null || covered(one) < covered(best) ? one : best), null) ?? right;
  const pick = fitting ?? least;
  return { ...pick, fits: Boolean(fitting), inside: inside(pick), covers: covered(pick) };
}

// The step, in px, of the places searched for a box when no side of its point has room.
const SPOT_STEP = 8;

export interface AnnotationSpot extends AnnotationPlace {
  away: number;
}

const along = (lo: number, hi: number): number[] =>
  hi < lo ? [] : [...Array.from({ length: Math.floor((hi - lo) / SPOT_STEP) + 1 }, (_, n) => lo + n * SPOT_STEP), hi];

/**
 * The place nearest to the point (x, y) where a box of w by h is inside bounds and keeps the label gap from the ring of the point, the marks to avoid, and the boxes in
 * `taken`: the bounds are searched every SPOT_STEP px. It is used when no side of the point has room, so a crowded chart still gives the box a clear place, joined to its
 * point by the leader. Returns { side: 'free', cf, by, away, fits, inside, covers } where `away` is the distance from the point to the box, or null when no place is clear.
 */
export function annotationSpot({ x, y, w, h: height, bounds, ring, avoid = [], taken = [], labels = [] }: PlaceOptions): AnnotationSpot | null {
  const [x0, y0, x1, y1] = bounds;
  const covered = coverage({ x, y, w, h: height, ring, avoid, taken, labels });
  const away = (cf: number, by: number): number => Math.hypot(x - Math.max(cf, Math.min(cf + w, x)), y - Math.max(by, Math.min(by + height, y)));
  let best: AnnotationSpot | null = null;
  for (const by of along(y0, y1 - height)) {
    for (const cf of along(x0, x1 - w)) {
      if (covered({ cf, by }) === 0 && (best === null || away(cf, by) < best.away)) {
        best = { side: 'free', cf, by, away: away(cf, by), fits: true, inside: true, covers: 0 };
      }
    }
  }
  return best;
}

// The widths, in characters of a line, that are tried after the width asked for: a label that has no room at its width may have room as a taller, narrower box.
const NARROWER = [16, 10];

interface Shaped extends AnnotationPlace {
  lines: string[];
  w: number;
  h: number;
}

export interface AnnotationOptions {
  x: number;
  y: number;
  text: string;
  bounds: Bounds;
  chars?: number;
  ring?: number;
  avoid?: readonly Mark[];
  taken?: readonly Box[];
  labels?: readonly Box[];
}

// The wrap of the text, the box it makes, and the side that annotationPlace gives it, for each width tried.
function shapesOf({ x, y, text, bounds, chars = 24, ring = 10, avoid = [], taken = [], labels = [] }: AnnotationOptions): [Shaped, ...Shaped[]] {
  const longest = Math.max(
    ...String(text)
      .split(/\s+/)
      .map((word) => word.length),
  );
  const shaped = (width: number): Shaped => {
    const lines = fitLines(text, Math.max(width, longest), Infinity) ?? [];
    const w = Math.max(...lines.map((l) => textWidth(l))) + 16;
    const boxHeight = lines.length * 16 + 10;
    return { lines, w, h: boxHeight, ...annotationPlace({ x, y, w, h: boxHeight, bounds, ring, avoid, taken, labels }) };
  };
  return [shaped(chars), ...NARROWER.filter((width) => width < chars).map(shaped)];
}

// The shape to draw: the first wrap that has a side with room; with none, the clear place nearest to the point (annotationSpot) for the widest wrap that has one;
// with none, the wrap and side that stay inside the bounds and cover the fewest.
function chosenShape(
  shapes: readonly [Shaped, ...Shaped[]],
  { x, y, bounds, ring = 10, avoid = [], taken = [], labels = [] }: AnnotationOptions,
): Shaped {
  const [primary] = shapes;
  const spots = (): (Shaped & AnnotationSpot)[] =>
    shapes.flatMap((one) => {
      const spot = annotationSpot({ x, y, w: one.w, h: one.h, bounds, ring, avoid, taken, labels });
      return spot ? [{ ...one, ...spot }] : [];
    });
  const inside = shapes.filter((one) => one.inside);
  const fallback = (): Shaped => inside.reduce((best, one) => (one.covers < best.covers ? one : best), inside[0] ?? primary);
  return (
    shapes.find((one) => one.fits) ??
    spots().reduce<(Shaped & AnnotationSpot) | null>((best, one) => (best === null || one.away < best.away ? one : best), null) ??
    fallback()
  );
}

/**
 * A text label attached to a point. A ring marks the point, a leader line joins it to a box of all the text of the label, wrapped to the width asked for (`chars`)
 * in as many lines as it takes. A wrap that does not hold all of the text is never used: a narrower wrap has more lines, never a cut.
 * bounds: [x0, y0, x1, y1] of the area the box must stay inside. avoid: the other marks of the chart, as [x, y, radius]. taken: the boxes of the other labels of the chart. labels: the
 * boxes that the leader does not cross.
 * The box keeps the label gap from all of them. It goes where annotationPlace puts it, at the first wrap that has a side with room; with none, at the clear place
 * nearest to the point that annotationSpot finds, for the widest wrap that has one; with none, at the wrap and side that stay inside the bounds and cover the fewest.
 */
export function chartAnnotation(options: AnnotationOptions): VNode {
  const { x, y, ring = 10 } = options;
  // The height is not named h here: that name is the function that the JSX below calls.
  const { lines, w, h: boxH, cf: boxX, by } = chosenShape(shapesOf(options), options);
  // The leader runs from the ring to the nearest point of the edge of the box.
  const cx = Math.max(boxX, Math.min(boxX + w, x));
  const cy = Math.max(by, Math.min(by + boxH, y));
  const dx = cx - x;
  const dy = cy - y;
  const len = Math.hypot(dx, dy) || 1;
  const sx = x + (dx / len) * ring;
  const sy = y + (dy / len) * ring;
  return (
    <g class="cf-chart-annotation" part="annotation">
      <circle class="cf-chart-annotation__ring" cx={x} cy={y} r={ring}></circle>
      <line class="cf-chart-annotation__leader" x1={sx} y1={sy} x2={cx} y2={cy}></line>
      <rect class="cf-chart-annotation__box" x={boxX} y={by} width={w} height={boxH} rx="4"></rect>
      <text class="cf-chart-annotation__text" x={boxX + 8} y={by + 5}>
        {lines.map((l, i) => (
          <tspan x={boxX + 8} dy={i ? 16 : 13}>
            {l}
          </tspan>
        ))}
      </text>
    </g>
  );
}
