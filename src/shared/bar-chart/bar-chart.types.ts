import type { ChartRow } from '../chart.helpers';

// A note placed on the bar of the category with that label.
export interface BarAnnotation {
  label: string;
  text: string;
}

// The detail of cf-point-focus: the bar that became the active reading. A group of bars has `values`, one for each series, in place of `value`.
export interface BarFocus {
  index: number;
  label?: string;
  value?: number | null;
  values?: ChartRow['values'];
}
