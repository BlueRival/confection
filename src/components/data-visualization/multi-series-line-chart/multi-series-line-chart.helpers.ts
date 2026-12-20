import type { ChartRow } from '../../../shared/chart.helpers';
import type { LineSeries } from '../../../shared/line-chart/line-chart.types';

export const MAX_SINGLE = 4;

// The lowest and highest value of the value axis that every panel shares, so a panel can be compared with another. A fixed end wins.
export function sharedRange(
  data: readonly ChartRow[],
  series: readonly LineSeries[],
  min?: number,
  max?: number,
): [number | undefined, number | undefined] {
  if (min !== undefined && max !== undefined) {
    return [min, max];
  }
  const values = data.flatMap((row) => series.map((s) => row.values?.[s.key])).filter((v): v is number => typeof v === 'number');
  return [min ?? (values.length ? Math.min(0, ...values) : undefined), max ?? (values.length ? Math.max(...values) : undefined)];
}
