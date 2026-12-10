import type { ChartPoint } from '../../../shared/chart.helpers';

// One series of a grouped bar chart: the key of its values in each row, its name, and its categorical color (1 to 8).
export interface BarSeries {
  key: string;
  label: string;
  color?: number;
}

// A series with the color slot it draws in.
export interface BarPart {
  key: string;
  label: string;
  color: number;
}

// The reading of one group: its category, and the value of every series.
export interface GroupPoint extends ChartPoint {
  values: Readonly<Record<string, number | null | undefined>>;
}
