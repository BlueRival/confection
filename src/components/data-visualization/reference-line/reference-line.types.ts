// The reference line that a chart draws across its plot: a value, its label, and the look of the line (target, threshold, or today).
export interface ChartReference {
  value: number;
  label: string;
  variant?: 'target' | 'threshold' | 'today';
}
