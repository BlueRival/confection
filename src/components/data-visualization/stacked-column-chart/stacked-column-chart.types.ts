import type { BandScale } from '../../../shared/chart.helpers';

// What renderPlot measures once and the parts of a column share.
export interface ColumnStack {
  x: BandScale;
  y: (v: number) => number;
  top: number;
  bottom: number;
  max: number;
  count: number;
  every: number;
}
