import type { Circle } from '../../../shared/chart-parts/chart-parts.circle';

const WIDEST = 24;
// The space between two bars at the inner circle, where they are closest.
const GAP = 2;

/** The width of a bar: as wide as the inner circle has room for, so bars never touch, and not wider than a column of a column chart. */
export const barWidth = (hole: number, count: number): number =>
  Math.max(1, Math.min(WIDEST, 2 * hole * Math.sin(Math.PI / Math.max(2, count)) - GAP));

/** Whether a value has a bar. A bar cannot start at the inner circle and go inward, so a value below zero has none. */
export const hasBar = (value: number | null): value is number => value !== null && value > 0;

/** How a bar that is drawn straight up from the center turns to its category, in degrees. */
export const turnOf = ({ cx, cy, labels }: Circle, category: number): string => `rotate(${(360 * category) / labels.length} ${cx} ${cy})`;
