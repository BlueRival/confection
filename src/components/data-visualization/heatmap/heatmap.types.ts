import type { ChartPoint } from '../../../shared/chart.helpers';

// A row or a column of the grid: the key that the data refers to, its name, and a short form of the name.
export interface HeatLine {
  key: string;
  label: string;
  short?: string;
}

// One cell in reading order: `label` is the column, `series` the row, and `row` and `column` their keys.
export interface HeatPoint extends ChartPoint {
  value: number | null;
  row: string;
  column: string;
}

export interface HeatLayout {
  labelW: number;
  colW: number;
}
