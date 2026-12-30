// The reference line that a chart draws across its plot: a value, its label, and the look of the line (target, threshold, or today). In a chart with two
// axes of values, `axis` says which one the value belongs to.
export interface ChartReference {
  value: number;
  label: string;
  variant?: 'target' | 'threshold' | 'today';
  axis?: 'x' | 'y';
}
