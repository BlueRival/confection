import type { ChartPoint } from '../../../shared/chart.helpers';

// A row or a column of the grid: the key that the data refers to, and its name.
export interface MatrixLine {
  key: string;
  label: string;
}

// A status a cell can have. `shape` is circle, triangle, square, or dash; `tone` is good, caution, bad, or neutral.
export interface MatrixStatus {
  key: string;
  label: string;
  short: string;
  tone: string;
  shape: string;
}

// One cell in reading order: `label` is the column, `series` the row, and `r` and `c` their positions.
export interface MatrixPoint extends ChartPoint {
  r: number;
  c: number;
}

// How the heads of the columns are drawn: wrapped (`lines`) or turned to read upward.
export interface MatrixHeaders {
  turned: boolean;
  lines: string[][];
  height: number;
  every: number;
}

export interface MatrixLayout {
  labelW: number;
  colW: number;
}
