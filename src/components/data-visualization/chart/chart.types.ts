import type { BandScale, ChartRow, FormatOptions } from '../../../shared/chart.helpers';
import type { AxisNames, DateLabel } from '../../../shared/chart-parts/chart-parts.axis';
import type { ChartNote } from '../../../shared/chart-notes';
import type { Box } from '../../../shared/label-boxes';
import type { ChartReference } from '../../../shared/reference-line.types';

/** How a series is drawn. */
export type SeriesType = 'bar' | 'line' | 'area';

/**
 * One series of a chart: the key of its values in each row, its name, how it is drawn, and its color (a slot from 1 to 8, or a severity name). A series with `plan` is
 * a plan, a target or a forecast and no measured data: a dashed line in a neutral color, with no label at its end.
 */
export interface ChartSeries {
  key: string;
  label: string;
  type?: SeriesType;
  color?: number | string;
  plan?: boolean;
}

// A series as it is drawn. The one series of a chart without `series` has an empty key.
export interface ChartPart {
  key: string;
  label: string;
  type: SeriesType;
  color: number | string;
  plan: boolean;
  stacked: boolean;
}

// One piece of a bar: its series, its place among the bars of the category, and the values it runs from and to. A bar that is not stacked is one piece.
export interface BarPiece extends ChartPart {
  slot: number;
  value: number;
  from: number;
  to: number;
  first: boolean;
  last: boolean;
}

// One label of the data: its name in the data, in full and on the axis, its value (the total when it is stacked), the value of every series, and the pieces of its bars.
export interface ChartGroup {
  id: string;
  label: string;
  name: string;
  value: number | null;
  values: NonNullable<ChartRow['values']>;
  pieces: BarPiece[];
}

// A line, or an area with its upper and its lower edge, with a value for each group. A missing value is null.
export interface Trace {
  part: ChartPart;
  highs: (number | null)[];
  lows: number[];
}

export type BarLabels = 'auto' | 'all' | 'none';

// What the drawing of a chart needs to know.
export interface Drawing {
  groups: readonly ChartGroup[];
  traces: readonly Trace[];
  // The number of bars side by side in a category.
  slots: number;
  stacked: boolean;
  horizontal: boolean;
  labels: BarLabels;
  // Whether a value above zero is written with a plus sign.
  signed: boolean;
  emphasizeLast: boolean;
  fmt: FormatOptions;
  min?: number;
  max?: number;
  references: readonly ChartReference[];
  annotations: readonly ChartNote[];
  // The height of the plot, and the height of a row of bars that lie.
  height: number;
  row: number;
}

// The end of a line or an area: where it is, and its label. The label is the last value, or the name of the band in a stack.
export interface TraceEnd {
  part: ChartPart;
  x: number;
  y: number;
  lines: string[];
  named: boolean;
  labelY: number;
  // Where the label stands, right of the end.
  labelX: number;
}

// What is measured once for a drawing `w` by `h` px: the ends of the plot, where a value is, the ticks, and the middle of each group.
export interface Plot {
  w: number;
  h: number;
  left: number;
  right: number;
  top: number;
  base: number;
  along: (value: number) => number;
  ticks: number[];
  fmtTick: (value: number) => string;
  xs: number[];
  ends: TraceEnd[];
}

export interface BarPlot extends Plot {
  band: BandScale;
  mark: number;
  names: AxisNames;
  nameY: number;
}

export interface LinePlot extends Plot {
  dates: DateLabel[];
}

// The value at the end of a bar: the category and the slot of the bar, where the text goes, and the box it takes.
export interface BarValue {
  group: number;
  slot: number;
  x: number;
  y: number;
  text: string;
  box: Box;
}
