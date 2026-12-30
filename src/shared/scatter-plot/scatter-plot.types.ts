import type { ChartRow } from '../chart.helpers';

// A group of marks as the developer gives it: the key the data names, its name, and its categorical color (1 to 8).
export interface ScatterGroupInput {
  key: string;
  label: string;
  color?: number;
}

// The marker shape of a group.
export type ScatterShape = 'circle' | 'square' | 'triangle' | 'diamond';

// A group as drawn: with its marker shape. The groups past the third are folded into one neutral "Other" with a diamond.
export interface ScatterGroup {
  key: string;
  label: string;
  color?: number;
  shape: ScatterShape;
  other?: boolean;
  single?: boolean;
  members?: string[];
}

// One mark: its numbers, and the row it came from.
export interface ScatterItem {
  label: string;
  x: number;
  y: number;
  size?: number;
  group?: ChartRow[string];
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
