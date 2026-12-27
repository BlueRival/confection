import type { ChartRow } from '../chart.helpers';

// The detail of cf-point-focus: the bar that became the active reading. A group of bars has `values`, one for each series, in place of `value`.
export interface BarFocus {
  index: number;
  label?: string;
  value?: number | null;
  values?: ChartRow['values'];
}
