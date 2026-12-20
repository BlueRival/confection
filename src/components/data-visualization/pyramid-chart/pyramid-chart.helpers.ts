import type { ChartRow } from '../../../shared/chart.helpers';
import type { LevelShape, PyramidLevel, Triangle } from './pyramid-chart.types';

// The sizes of the drawing of a pyramid chart.
export const TOP = 4;
// The least space from the text of one level to the next: two lines of text and a gap.
export const ROW = 40;
// The widest base for a height, so a wide container does not flatten the pyramid.
export const WIDEST = 1.5;
// The space between two levels.
const GAP = 2;
// The height of a very small level, so it can still be seen.
const SMALLEST = 1;

const numberOf = <Value>(value: Value): number | null => (typeof value === 'number' && Number.isFinite(value) ? value : null);
const sizeOf = (value: number | null): number => Math.max(0, value ?? 0);

/** The levels of the chart from its data, in the order given, with their shares of the total. A value below zero has no share. */
export const pyramidLevels = (data: readonly ChartRow[] | null | undefined): PyramidLevel[] => {
  const rows = (data ?? []).map(({ label = '', value }) => ({ label, value: numberOf(value) }));
  const total = rows.reduce((sum, { value }) => sum + sizeOf(value), 0);
  return rows.map(({ label, value }) => ({ label, value, share: value === null || value < 0 || total === 0 ? null : (value / total) * 100 }));
};

/**
 * The shapes of the levels in their triangle. The area of each level follows its value, because area is what the eye compares. The area of a triangle
 * grows with the square of its height, so the edge under a share of the total sits at the square root of that share.
 */
export const levelShapes = (levels: readonly PyramidLevel[], { top, height, base }: Triangle): LevelShape[] => {
  let above = 0;
  return levels.map(({ share }) => {
    const [from, to] = [Math.sqrt(above), Math.sqrt(Math.min(1, above + (share ?? 0) / 100))];
    above += (share ?? 0) / 100;
    const [y0, end] = [from * height, to * height];
    const y1 = share ? Math.max(y0 + SMALLEST, end - (to < 0.9999 ? GAP : 0)) : y0;
    return { y0: top + y0, y1: top + y1, half0: (from * base) / 2, half1: ((y1 / height) * base) / 2 };
  });
};
