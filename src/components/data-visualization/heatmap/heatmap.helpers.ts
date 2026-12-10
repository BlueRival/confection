import { values } from '../../../generated/values';

// The chart label type (type.label.sm), which the row labels, the column labels, and the values in the cells are set in.
export const FONT = 13;
export const GAP = 2;
export const HEADER = 30;
export const ROW: Readonly<Record<string, number | undefined>> = { sm: 32, md: 38, lg: 46 };

// The scales that `scale` may name: blue, the scale of the info color, and red.
const SCALES = ['blue', values.scales.info, 'red'];

// The scale that draws: the one `scale` names, or blue.
export const scaleNameOf = (scale: string): string => (SCALES.includes(scale) ? scale : 'blue');

// The word of the stylesheet class for a scale. The info scale has the fixed word `info`.
export const scaleClassOf = (name: string): string => (name === 'blue' || name === 'red' ? name : 'info');

// Step 1 to 9 of the scale for a value. A value outside the domain takes the nearest end step.
export function stepOf(v: number, [lo, hi]: readonly [number, number]): number {
  const t = hi === lo ? 1 : (v - lo) / (hi - lo);
  return Math.max(1, Math.min(9, 1 + Math.floor(t * 9)));
}
