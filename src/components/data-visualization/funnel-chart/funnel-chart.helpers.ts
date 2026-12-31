import type { ChartRow } from '../../../shared/chart.helpers';
import type { FunnelStage, Lane } from './funnel-chart.types';

export const TOP = 4;
/** The height of one stage in a narrow container, where the stages stand under each other. */
export const ROW: { readonly [size: string]: number | undefined; readonly md: number } = { sm: 44, md: 56, lg: 68 };
/** Each stage needs this much width to stand beside the others. */
export const NARROWEST = 104;
/** The part of the room of a stage that its column takes. The slope to the next column takes the rest. */
export const COLUMN = 0.6;
/** The space between two stages of the smooth shape. */
export const GAP = 3;
// The size of a stage with a very small value, so it can still be seen.
const SMALLEST = 3;
// How far the edges bend toward the slope of their neighbors: 0 gives straight lines, and 1 one curve without corners.
const BEND = 0.5;

const numberOf = <Value>(value: Value): number | null => (typeof value === 'number' && Number.isFinite(value) ? value : null);

// A share in percent. There is none without both values, or of a whole that is not above zero.
const shareOf = (part: number | null, whole: number | null): number | null =>
  part === null || whole === null || whole <= 0 ? null : (part / whole) * 100;

/** The stages of the chart from its data, in the order given, with their shares of the first stage and of the stage before. */
export const funnelStages = (data: readonly ChartRow[] | null | undefined): FunnelStage[] => {
  const values = (data ?? []).map(({ value }) => numberOf(value));
  return (data ?? []).map(({ label = '' }, i) => {
    const value = values[i] ?? null;
    return { label, value, ofFirst: i ? shareOf(value, values[0] ?? null) : null, ofBefore: i ? shareOf(value, values[i - 1] ?? null) : null };
  });
};

/** The size of each stage in the room for the largest one. A stage without a value has none. */
export const sizesOf = (stages: readonly FunnelStage[], room: number): (number | null)[] => {
  const largest = Math.max(0, ...stages.map(({ value }) => value ?? 0));
  return stages.map(({ value }) => {
    if (value === null) {
      return null;
    }
    return value > 0 ? Math.max(SMALLEST, (value / largest) * room) : 0;
  });
};

// The slope at the border of two stages, from the changes at its two sides: between them when both go the same way, and flat at a turn.
const slopeAt = (before: number, after: number): number => (before * after > 0 ? (2 * before * after) / (before + after) : 0);

/**
 * The two inner points of the curve of each stage toward the next, as sizes at a third and at two thirds of its way. The edge of a stage goes almost straight to the
 * size of the next one, and bends a little toward the slope of its neighbors. The last stage stays level.
 */
export const bendsOf = (sizes: readonly (number | null)[]): (readonly [number, number, number])[] => {
  const change = sizes.map((size, i) => {
    const next = sizes[i + 1] ?? null;
    return size === null || next === null ? 0 : next - size;
  });
  return sizes.map((size, i) => {
    const [from, own] = [size ?? 0, change[i] ?? 0];
    const toward = (other: number | undefined): number => (other ? own + (slopeAt(own, other) - own) * BEND : own);
    // The level end of the last stage is no slope to bend toward.
    const after = i + 2 < sizes.length ? change[i + 1] : undefined;
    return [from + toward(change[i - 1]) / 3, from + own - toward(after) / 3, from + own];
  });
};

const at = ({ turned, base }: Lane, along: number, across: number): string => (turned ? `${base + across},${along}` : `${along},${base - across}`);

/** The slope from the end of one column to the start of the next. */
export const slopePath = (lane: Lane, [a, b]: readonly [number, number], [from, to]: readonly [number, number]): string => {
  const middle = (a + b) / 2;
  return `M${at(lane, a, from)} C${at(lane, middle, from)} ${at(lane, middle, to)} ${at(lane, b, to)} L${at(lane, b, 0)} L${at(lane, a, 0)} Z`;
};

/** One stage of the smooth shape, the same on both sides of the line through its middle. */
export const smoothPath = (lane: Lane, [a, b]: readonly [number, number], size: number, [c1, c2, to]: readonly [number, number, number]): string => {
  const third = (b - a) / 3;
  const point = (along: number, across: number): string => at(lane, along, across / 2);
  return [
    `M${point(a, size)} C${point(a + third, c1)} ${point(b - third, c2)} ${point(b, to)}`,
    `L${point(b, -to)} C${point(b - third, -c2)} ${point(a + third, -c1)} ${point(a, -size)} Z`,
  ].join(' ');
};
