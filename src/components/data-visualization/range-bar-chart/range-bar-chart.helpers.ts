import type { ChartRow } from '../../../shared/chart.helpers';
import type { RangeRow } from './range-bar-chart.types';

// The sizes of the drawing of a range bar chart.
export const FONT = 13;
export const LABEL_CHARS = 24;
// The share of the width that the names may take: each bar has a value at both ends, so they get less than in a chart with one value.
export const NAME_SHARE = 0.4;
export const ROW: { readonly [size: string]: number | undefined; readonly md: number } = { sm: 36, md: 44, lg: 52 };
export const TOP = 8;
export const AXIS_BAND = 30;
// The space between the end of a bar and its value.
export const VALUE_GAP = 8;
// The width of a bar whose two ends are the same value, so it can still be seen.
export const SMALLEST_BAR = 4;

const isEnd = <Value>(value: Value): value is Value & number => typeof value === 'number' && Number.isFinite(value);

/** The rows of the chart from its data. The lower value is always the low end, whichever field holds it. */
export const rangeRows = (data: readonly ChartRow[] | null | undefined): RangeRow[] =>
  (data ?? []).map((row) => {
    const { label = '', values: { low, high } = {} } = row;
    return { label, range: isEnd(low) && isEnd(high) ? [Math.min(low, high), Math.max(low, high)] : null };
  });
