import type { BandScale, ChartRow, FormatOptions } from '../../../shared/chart.helpers';
import type { AxisNames } from '../../../shared/chart-parts/chart-parts.axis';
import type { CategoryNote } from '../../../shared/chart-notes';
import type { Box } from '../../../shared/label-boxes';
import type { ChartReference } from '../reference-line/reference-line.types';

/** One series of a bar chart: the key of its values in each row, its name, and its color (a slot from 1 to 8, or a severity name). */
export interface BarSeries {
  key: string;
  label: string;
  color?: number | string;
}

// A series with the color it draws in.
export interface BarPart {
  key: string;
  label: string;
  color: number | string;
}

/** The bar, or the group of bars, that became the active reading. A chart with series has `values`, and a `value` only when it stacks them. */
export interface BarFocus {
  index: number;
  label: string | undefined;
  value?: number | null;
  values?: ChartRow['values'];
}

// One piece of a bar: its series, its place among the bars of the category, and the values it runs from and to. A bar that is not stacked is one piece.
export interface BarPiece extends BarPart {
  slot: number;
  value: number;
  from: number;
  to: number;
  first: boolean;
  last: boolean;
}

// One category: its name in the data, in full and on the axis, its value (the total when it is stacked), and its pieces.
export interface BarGroup {
  id: string;
  label: string;
  name: string;
  value: number | null;
  values: NonNullable<ChartRow['values']>;
  pieces: BarPiece[];
}

export type BarLabels = 'auto' | 'all' | 'none';

// What the drawing of a bar chart needs to know.
export interface BarDrawing {
  groups: readonly BarGroup[];
  // The number of bars side by side in a category.
  slots: number;
  stacked: boolean;
  horizontal: boolean;
  labels: BarLabels;
  fmt: FormatOptions;
  references: readonly ChartReference[];
  annotations: readonly CategoryNote[];
  // The height of the plot of upright bars, and the height of a row of bars that lie.
  height: number;
  row: number;
}

// What is measured once for a drawing `w` by `h` px: where a value and a category are, the ends of the plot, the ticks, and the names of the categories.
export interface BarPlot {
  w: number;
  h: number;
  left: number;
  top: number;
  base: number;
  along: (value: number) => number;
  band: BandScale;
  mark: number;
  ticks: number[];
  fmtTick: (value: number) => string;
  names: AxisNames;
  nameY: number;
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
