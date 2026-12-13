import type { BandScale } from '../../../shared/chart.helpers';
import type { AxisNames } from '../../../shared/chart-parts/chart-parts.axis';

// The four values of one period.
export interface Prices {
  readonly open: number;
  readonly high: number;
  readonly low: number;
  readonly close: number;
}

// Whether a period ended above its first value, below it, or at it.
export type Move = 'rise' | 'fall' | 'unchanged';

// One period of the chart. `prices` is null when any of the four values is missing.
export interface Candle {
  readonly label: string;
  readonly prices: Prices | null;
}

export type CandlePointFocus = { index: number; label: string } & { [end in keyof Prices]: number | null };

// What renderPlot measures once and the parts of the drawing share.
export interface CandlestickPlot {
  readonly candles: readonly Candle[];
  readonly ticks: readonly number[];
  readonly fmtTick: (v: number) => string;
  readonly left: number;
  readonly right: number;
  readonly bottom: number;
  readonly x: BandScale;
  readonly names: AxisNames;
  readonly y: (v: number) => number;
}
