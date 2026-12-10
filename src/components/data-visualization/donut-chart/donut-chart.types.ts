import type { ChartPoint } from '../../../shared/chart.helpers';

// One part of the whole: its name, its value, its categorical color (or the neutral "other"), and its share of the total in percent.
export interface DonutPart extends ChartPoint {
  label: string;
  value: number;
  color: number | string;
  other?: boolean;
  share: number;
}

// The start and end of a part around the ring, in radians, clockwise from the top.
export interface Span {
  a0: number;
  a1: number;
}
