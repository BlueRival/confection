import type { BandScale } from '../../../shared/chart.helpers';

// What renderPlot measures once and the parts of the drawing share.
export interface HorizontalBarPlot {
  values: number[];
  valueText: string[];
  lines: string[][];
  left: number;
  ticks: number[];
  fmtTick: (v: number) => string;
  x: (v: number) => number;
  band: BandScale;
  plotBottom: number;
}
