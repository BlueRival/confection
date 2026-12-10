import type { BandScale } from '../../../shared/chart.helpers';
import type { AxisNames } from '../../../shared/chart-parts/chart-parts.axis';

// One bar of a waterfall: its start level, end level, and kind.
export interface WaterfallStep {
  label: string;
  kind: 'total' | 'increase' | 'decrease';
  change: number;
  start: number;
  end: number;
}

// Where a step's bar and its value label go.
export interface WaterfallPlace {
  barTop: number;
  barH: number;
  labelUp: boolean;
  labelY: number;
}

// What renderPlot measures once and the parts of the drawing share.
export interface WaterfallPlot {
  steps: WaterfallStep[];
  ticks: number[];
  fmtTick: (v: number) => string;
  top: number;
  left: number;
  x: BandScale;
  names: AxisNames;
  bottom: number;
  y: (v: number) => number;
  text: (s: WaterfallStep) => string;
  place: (s: WaterfallStep) => WaterfallPlace;
  kept: boolean[];
  w: number;
  h: number;
}
