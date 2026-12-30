import type { ChartRow } from '../../../shared/chart.helpers';
import type { ChartNote } from '../../../shared/chart-notes';
import type { LineSeries } from '../../../shared/line-chart/line-chart.types';

// The most series that one chart draws before `layout: 'auto'` gives each series a small chart of its own.
export const MAX_SINGLE = 4;

// The lowest and highest value of the value axis that every small chart shares, so one can be compared with another. `marks` are the values of the reference lines.
// A fixed end wins.
export function sharedRange(
  data: readonly ChartRow[],
  { series, marks, min, max }: { series: readonly LineSeries[]; marks: readonly number[]; min?: number; max?: number },
): [number | undefined, number | undefined] {
  const values = data.flatMap((row) => series.map((s) => row.values?.[s.key])).filter((v): v is number => typeof v === 'number');
  const all = [...values, ...marks];
  return [min ?? (all.length ? Math.min(0, ...all) : undefined), max ?? (all.length ? Math.max(...all) : undefined)];
}

// The notes of the small chart of series `index`. A note that names no series belongs to the first one, as in a chart of all series.
export const notesOf = (notes: readonly ChartNote[], series: readonly LineSeries[], index: number): ChartNote[] =>
  notes.filter((note) => (note.series ?? series[0]?.key) === series[index]?.key);
