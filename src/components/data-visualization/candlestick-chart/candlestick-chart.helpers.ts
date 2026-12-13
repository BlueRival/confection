import type { ChartRow } from '../../../shared/chart.helpers';
import type { Candle, Move, Prices } from './candlestick-chart.types';

export const TOP = 12;
export const LABEL_LINE = 15.6;
// The width of the line around a body, which is also the width of the line through the candle.
export const LINE = 2;
// The height of the body of a period that opened and closed at the same value, so it can still be seen.
export const SMALLEST_BODY = 3;

const isPrice = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);

/** The periods of the chart from its data. A period without all four values has no candle. */
export const candlesOf = (data: readonly ChartRow[] | null | undefined): Candle[] => (data ?? []).map((row) => {
  const { label = '', open, high, low, close } = row;
  return { label, prices: isPrice(open) && isPrice(high) && isPrice(low) && isPrice(close) ? { open, high, low, close } : null };
});

export const moveOf = ({ open, close }: Prices): Move => {
  if (close === open) return 'unchanged';
  return close > open ? 'rise' : 'fall';
};

export const MOVES: ReadonlyArray<readonly [Move, string]> = [['rise', 'Rise'], ['fall', 'Fall'], ['unchanged', 'Unchanged']];
