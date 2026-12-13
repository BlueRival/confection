import type { BandScale } from '../../../shared/chart.helpers';

/** One row of the chart: a name with its lowest and highest value, or no range when an end is missing. */
export interface RangeRow {
  readonly label: string;
  readonly range: readonly [low: number, high: number] | null;
}

/** What renderPlot measures once and the parts of the drawing share. */
export interface RangeBarPlot {
  readonly rows: readonly RangeRow[];
  readonly lines: readonly (readonly string[])[];
  readonly left: number;
  readonly ticks: readonly number[];
  readonly fmtTick: (v: number) => string;
  readonly fmtEnd: (v: number) => string;
  readonly x: (v: number) => number;
  readonly band: BandScale;
  readonly plotBottom: number;
}

/** The detail of the event that tells which bar is read: its number, its name, and its two ends (null when the row has no range). */
export interface RangePointFocus {
  readonly index: number;
  readonly label: string;
  readonly from: number | null;
  readonly to: number | null;
}
