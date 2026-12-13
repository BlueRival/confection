import type { ChartPoint, ChartReading } from '../chart.helpers';

// One series of a stacked chart: the key of its values in each row, its name, and its color (a slot from 1 to 8, or a severity name).
export interface StackSeries {
  key: string;
  label: string;
  color?: number | string;
}

// A series with the color it draws in.
export interface StackPart {
  key: string;
  label: string;
  color: number | string;
}

// One part of a bar: its series, and its value, which is null when the data has none.
export interface Segment extends StackPart {
  value: number | null;
}

// One bar: its category, its total, and its parts.
export interface StackPoint extends ChartPoint {
  label: string;
  value: number;
  segments: Segment[];
  // The name of the bar on the axis, when it differs from its label.
  axis?: string;
}

// A part placed along the bar: from where to where it runs, in values.
export interface StackSpan {
  segment: Segment;
  from: number;
  to: number;
  index: number;
  count: number;
}

// The reading of a bar, with its total as text for the tooltip.
export interface StackReading extends ChartReading {
  total: string;
}
