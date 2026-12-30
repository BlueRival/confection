import type { ChartPoint } from '../../../shared/chart.helpers';

// One row: the value, its target, and the color slot of its fill.
export interface MeterPoint extends ChartPoint {
  value: number;
  target: number;
  color: number;
}

// What renderPlot measures once and the parts of the drawing share.
export interface MeterPlot {
  w: number;
  rowH: number;
  mark: number;
  lines: string[][];
  left: number;
  right: number;
  x: (v: number) => number;
  text: (v: number) => string;
}
