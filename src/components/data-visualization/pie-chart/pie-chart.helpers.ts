import type { ChartRow } from '../../../shared/chart.helpers';
import type { PiePart, Span } from './pie-chart.types';

export const RING = 24;
export const GAP = 2;
export const TOTAL_LINE = 4;
export const LABEL_LINE = 22;

// Shares always show 1 decimal place, so a column of them lines up.
export const pct = (share: number): string => `${share.toFixed(1)}%`;

export const point = (cx: number, cy: number, r: number, a: number): [number, number] => [cx + r * Math.cos(a), cy + r * Math.sin(a)];

// The path of one ring segment from angle a0 to a1 (radians, clockwise), between the radii inner and outer.
export function sector(cx: number, cy: number, inner: number, outer: number, a0: number, a1: number): string {
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const [ox0, oy0] = point(cx, cy, outer, a0);
  const [ox1, oy1] = point(cx, cy, outer, a1);
  const [ix1, iy1] = point(cx, cy, inner, a1);
  const [ix0, iy0] = point(cx, cy, inner, a0);
  return `M${ox0},${oy0}A${outer},${outer} 0 ${large} 1 ${ox1},${oy1}L${ix1},${iy1}A${inner},${inner} 0 ${large} 0 ${ix0},${iy0}Z`;
}

// A whole ring, for a single part: 2 full circles, filled with the even-odd rule.
export function fullRing(cx: number, cy: number, inner: number, outer: number): string {
  const circle = (r: number, sweep: number): string =>
    `M${cx + r},${cy}A${r},${r} 0 1 ${sweep} ${cx - r},${cy}A${r},${r} 0 1 ${sweep} ${cx + r},${cy}Z`;
  return circle(outer, 1) + circle(inner, 0);
}

// The angles of every part around the ring, from the top, clockwise.
export function spansOf(values: readonly number[], total: number): Span[] {
  const start = -Math.PI / 2;
  let cum = 0;
  return values.map((v) => {
    const a0 = start + (cum / (total || 1)) * 2 * Math.PI;
    cum += v;
    return { a0, a1: start + (cum / (total || 1)) * 2 * Math.PI };
  });
}

const colorOf = (color: ChartRow[string]): number | string | undefined =>
  typeof color === 'number' || typeof color === 'string' ? color : undefined;

/** How the smallest parts fold into one: past `limit` parts, the first `keep` stay and the rest become one part named `other`. */
export interface Fold {
  readonly limit: number;
  readonly keep: number;
  readonly other: string;
}

// A pie folds its smallest parts so that it has at most 5, "Other" included. A ring has room for 6 and "Other".
export const foldOf = (donut: boolean, other: string): Fold => (donut ? { limit: 6, keep: 6, other } : { limit: 5, keep: 4, other });

/**
 * The parts, largest first. Past `limit` parts the rest, from the `keep`th on, become one "Other" part, last, in the neutral color.
 * A part takes the color its row names, or the slot of its position.
 */
export function partsOf(data: readonly ChartRow[], { limit, keep, other }: Fold): PiePart[] {
  const rows = data
    .map((d) => ({ label: d.label ?? '', value: Math.max(0, d.value ?? 0), color: colorOf(d.color), other: false }))
    .toSorted((a, b) => b.value - a.value);
  const folded = rows.length > limit;
  const kept = folded ? rows.slice(0, keep) : rows;
  if (folded) {
    kept.push({ label: other, value: rows.slice(keep).reduce((sum, r) => sum + r.value, 0), color: undefined, other: true });
  }
  const total = kept.reduce((sum, r) => sum + r.value, 0);
  return kept.map((r, i) => ({ ...r, color: r.color ?? i + 1, share: total ? (r.value / total) * 100 : 0 }));
}

export const FONT = 13;
// A label sits at this share of the radius.
export const LABEL_AT = 0.62;

// The path of one wedge from angle a0 to a1 (radians, clockwise).
export function wedge(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const [x0, y0] = point(cx, cy, r, a0);
  const [x1, y1] = point(cx, cy, r, a1);
  return `M${cx},${cy}L${x0},${y0}A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1},${y1}Z`;
}

// A whole disc, for a single part.
export const fullWedge = (cx: number, cy: number, r: number): string =>
  `M${cx - r},${cy}A${r},${r} 0 1 1 ${cx + r},${cy}A${r},${r} 0 1 1 ${cx - r},${cy}Z`;

// The name of the color of a part in its class: s1 to s8, or other.
export const slotOf = (p: PiePart): string => (p.other ? 'other' : `s${p.color}`);
