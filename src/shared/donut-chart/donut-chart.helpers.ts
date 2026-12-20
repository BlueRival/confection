import type { ChartRow } from '../chart.helpers';
import type { DonutPart, Span } from './donut-chart.types';

export const MAX_PARTS = 6;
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

/**
 * The parts, largest first. Past `limit` parts the rest, from the `keep`th on, become one "Other" part, last, in the neutral color.
 * A part takes the color its row names, or the slot of its position.
 */
/** How the smallest parts fold into one: past `limit` parts, the first `keep` stay and the rest become one part named `other`. */
export interface Fold {
  readonly limit: number;
  readonly keep: number;
  readonly other: string;
}

export function partsOf(data: readonly ChartRow[], { limit, keep, other }: Fold): DonutPart[] {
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
