import type { ChartPoint } from '../../../shared/chart.helpers';

// One state tile: its name, its abbreviation, and its place on the grid of 12 columns and 8 rows.
export interface StateTile {
  name: string;
  abbr: string;
  col: number;
  row: number;
}

// One state in reading order.
export interface StatePoint extends ChartPoint {
  value: number | null;
  state: StateTile;
}

// The class edges of the legend and the ramp step of each class.
export interface ValueClasses {
  edges: number[];
  steps: number[];
}
