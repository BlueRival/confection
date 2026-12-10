import { point } from '../../../shared/donut-chart/donut-chart.helpers';

export const MAX_PARTS = 5;
export const FONT = 13;
// The gold slot takes a dark label; every other slot takes a white one.
export const DARK_LABEL_SLOT = 4;
// A label sits at this share of the radius.
export const LABEL_AT = 0.62;

// The path of one wedge from angle a0 to a1 (radians, clockwise).
export function wedge(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const [x0, y0] = point(cx, cy, r, a0);
  const [x1, y1] = point(cx, cy, r, a1);
  return `M${cx},${cy}L${x0},${y0}A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1},${y1}Z`;
}

// A whole disc, for a single part.
export const fullWedge = (cx: number, cy: number, r: number): string => `M${cx - r},${cy}A${r},${r} 0 1 1 ${cx + r},${cy}A${r},${r} 0 1 1 ${cx - r},${cy}Z`;
