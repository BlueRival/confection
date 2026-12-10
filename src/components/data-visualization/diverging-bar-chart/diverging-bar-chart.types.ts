import type { BandScale } from '../../../shared/chart.helpers';

// What renderPlot measures once and the parts of the drawing share.
export interface DivergingPlot {
  w: number;
  values: number[];
  lines: string[][];
  left: number;
  ticks: number[];
  fmtTick: (v: number) => string;
  x: (v: number) => number;
  zero: number;
  band: BandScale;
  plotBottom: number;
  text: (v: number) => string;
  labelled: (i: number) => boolean;
}
