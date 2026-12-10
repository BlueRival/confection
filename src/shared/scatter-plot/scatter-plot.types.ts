import type { ChartRow } from '../chart.helpers';
import type { ChartReference } from '../../components/data-visualization/reference-line/reference-line.types';

// A group of marks as the developer gives it: the key the data names, its name, and its categorical color (1 to 8).
export interface ScatterGroupInput {
  key: string;
  label: string;
  slot?: number;
}

// A group as drawn: with its marker shape. The groups past the third are folded into one neutral "Other" with a diamond.
export interface ScatterGroup {
  key: string;
  label: string;
  slot?: number;
  shape: string;
  other?: boolean;
  single?: boolean;
  members?: string[];
}

// A reference line of the scatter plot: horizontal by default, or vertical when `axis` is x.
export interface ScatterReference extends ChartReference {
  axis?: 'x' | 'y';
}

// A note on the mark with that id.
export interface ScatterNote {
  id: unknown;
  text: string;
}

// One mark: its numbers, and the row it came from.
export interface ScatterItem {
  id: unknown;
  label: string;
  x: number;
  y: number;
  size?: number;
  group?: unknown;
  row: ChartRow;
}

// A mark of the legend of the interactive legend.
export interface ScatterLegendItem {
  key: string;
  label: string;
  slot?: number;
  shape: string;
  tone?: string;
}

// The position and radius of a mark, in px.
export type MarkAt = [number, number, number];

// What renderPlot measures once and the parts of the drawing share.
export interface ScatterFrame {
  w: number;
  plotH: number;
  left: number;
  right: number;
  top: number;
  base: number;
  x: (v: number) => number;
  y: (v: number) => number;
  xTicks: number[];
  yTicks: number[];
  fmtX: (v: number) => string;
  fmtY: (v: number) => string;
}
