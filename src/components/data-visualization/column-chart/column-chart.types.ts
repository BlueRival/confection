import type { BandScale, ChartPoint } from '../../../shared/chart.helpers';
import type { ChartReference } from '../reference-line/reference-line.types';

// A note placed on the column of the data row with that label.
export interface ColumnAnnotation {
  label: string;
  text: string;
}

// A readable value: `label` is the long form of the date, `axis` the short form drawn under the column.
export interface ColumnPoint extends ChartPoint {
  axis: string;
}

// What renderPlot measures once and the parts of the drawing share.
export interface ColumnPlot {
  h: number;
  w: number;
  values: number[];
  refs: ChartReference[];
  ticks: number[];
  fmtTick: (v: number) => string;
  left: number;
  top: number;
  bottom: number;
  y: (v: number) => number;
  zero: number;
  x: BandScale;
  every: number;
  shown: (i: number) => boolean;
  valueAt: (i: number) => { x: number; y: number; text: string };
  valueText: (v: number) => string;
}
