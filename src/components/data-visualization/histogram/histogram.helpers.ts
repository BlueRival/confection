import { niceTicks } from '../../../shared/chart.helpers';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import type { HistogramBin } from './histogram.types';

export const FONT = 12;
export const GAP = 2;

export interface BinOptions {
  binWidth: number;
  binCount: number;
  min?: number;
  max?: number;
}

// The bins of a list of values: { from, to, count }. A value belongs to the bin that starts at or below it. The last bin
// also holds the value at its end.
export function histogramBins<Value>(data: readonly Value[], { binWidth, binCount, min, max }: BinOptions): HistogramBin[] {
  const values = data.filter((v): v is Value & number => typeof v === 'number' && Number.isFinite(v));
  if (!values.length) {
    return [];
  }
  const lo = min ?? Math.min(...values);
  const hi = max ?? Math.max(...values);
  let edges: number[];
  if (binWidth > 0) {
    const first = Math.floor(lo / binWidth) * binWidth;
    const n = Math.max(1, Math.ceil((hi - first) / binWidth - 1e-9));
    edges = Array.from({ length: n + 1 }, (_, k) => first + k * binWidth);
  } else {
    edges = niceTicks(lo, hi, binCount || Math.min(12, Math.max(5, Math.round(Math.sqrt(values.length)))));
  }
  const bins = edges.slice(0, -1).map((from, i) => ({ from, to: nth(edges, i + 1), count: 0 }));
  for (const v of values) {
    if (v < nth(edges, 0) || v > nth(edges, -1)) {
      continue;
    }
    const bin = bins.find((b, n) => v >= b.from && (v < b.to || n === bins.length - 1));
    if (bin) {
      bin.count += 1;
    }
  }
  return bins;
}
