import type { BandScale, ChartPoint } from '../../../shared/chart.helpers';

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

/** The detail of the event that tells which mark has the focus: its number, and what the data says of it. */
export type HorizontalBarPointFocus = { index: number } & Partial<ChartPoint>;
