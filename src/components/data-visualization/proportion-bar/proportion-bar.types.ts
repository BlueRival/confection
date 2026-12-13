import type { ChartPoint } from '../../../shared/chart.helpers';

// One part of the whole: its value, its share in percent, its color (a slot 1 to 8 or a severity level), and whether it is the folded "Other" part.
export interface ProportionPart extends ChartPoint {
  value: number;
  color?: string | number;
  other?: boolean;
  share: number;
}
