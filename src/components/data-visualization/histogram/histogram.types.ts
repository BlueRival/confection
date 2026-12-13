import type { ChartPoint } from '../../../shared/chart.helpers';

// One bin: the range it covers and how many values fall in it.
export interface HistogramBin {
  from: number;
  to: number;
  count: number;
}

// A readable value of a histogram: the bin, with its range as the label and its count as the value.
export interface HistogramPoint extends ChartPoint, HistogramBin {
  value: number;
}
