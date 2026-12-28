import { linearScale } from '../../../shared/chart.helpers';
import type { SparkValue } from './sparkline.types';

// Room around the line for the end dot and its ring, in px.
export const PAD = 6;

export const numbersOf = (values: readonly SparkValue[]): number[] => values.filter((v): v is number => typeof v === 'number');

// The index of the last value that is a number, or -1 when there is none.
export const lastNumber = (values: readonly SparkValue[]): number => values.findLastIndex((v) => typeof v === 'number');

// The path of the line through the values at (x(i), y(v)). A value that is not a number lifts the pen, so the line has a gap there.
export function linePath(values: readonly SparkValue[], x: (i: number) => number, y: (v: number) => number): string {
  let pen = false;
  return values
    .map((v, i) => {
      if (typeof v !== 'number') {
        pen = false;
        return '';
      }
      const step = `${pen ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`;
      pen = true;
      return step;
    })
    .join('');
}

// The height of a value in the drawing, `plotH` px tall. `min` and `max` fix the ends of the scale, and a value past a fixed end is drawn at that end. An end that is
// not fixed is the lowest or highest of the values and the target. Equal values are drawn at mid height.
export function heightOf(
  values: readonly number[],
  { min, max, target, plotH }: { min?: number; max?: number; target?: number; plotH: number },
): (v: number) => number {
  const all = target === undefined ? values : [...values, target];
  const lo = min ?? Math.min(...all);
  const hi = max ?? Math.max(...all);
  if (hi <= lo) {
    return () => plotH / 2;
  }
  const scale = linearScale([lo, hi], [plotH - PAD, PAD]);
  return (v) => scale(Math.min(hi, Math.max(lo, v)));
}
