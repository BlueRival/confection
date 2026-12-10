import type { BandScale } from '../../../shared/chart.helpers';

// One series of a chart of bars and lines: the key of its values in each row, its name, how it is drawn, and its categorical color (1 to 8).
export interface BarLineSeries {
  key: string;
  label: string;
  type?: string;
  slot?: number;
}

// A series with how it is drawn and the color slot it takes.
export interface BarLinePart {
  key: string;
  label: string;
  type: 'bar' | 'line';
  slot: number;
}

// One category of the chart: its name, and the value of every series.
export interface BarLineRow {
  label: string;
  values?: Readonly<Record<string, number | null | undefined>>;
}

// The last value of a line, and the index of its category.
export interface LineEnd {
  i: number;
  v: number;
}

// What renderPlot measures once and the parts of the drawing share.
export interface BarLineFrame {
  prefix: string;
  w: number;
  plotH: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
  ticks: number[];
  fmtTick: (v: number) => string;
  labelOf: (v: number) => string;
  x: BandScale;
  y: (v: number) => number;
  bars: BarLinePart[];
  lines: BarLinePart[];
  ends: { s: BarLinePart; end: LineEnd }[];
  endYs: number[];
  endOffset: number;
  markW: number;
  groupW: number;
  every: number;
  barValues: (number | null)[];
  barLabels: Set<number>;
}
