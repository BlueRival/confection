import { niceTicks, tickFormat } from '../chart.helpers';
import type { FormatOptions } from '../chart.helpers';
import { categoryAxis, tickColumn } from '../chart-parts/chart-parts';
import type { AxisNames } from '../chart-parts/chart-parts.axis';
import type { BandScale } from '../chart.helpers';
import type { Printable } from '../printable';

export interface BarFrame {
  ticks: number[];
  fmtTick: (v: number) => string;
  negative: boolean;
  left: number;
  x: BandScale;
  names: AxisNames;
  usual: number;
  bottom: number;
}

/**
 * What a drawing of upright bars holds around its plot when it is `w` wide: the ticks of the value axis for `values`, the names of the categories (`labels`,
 * wrapped or turned to fit), and the room below the plot. The room is `usual` unless the names need more; `below` says that a negative bar has its value
 * label under it, which needs room above the names. `height` is the height the chart has with names of the usual depth.
 */
export function barFrame({
  labels,
  values,
  below = true,
  w,
  height,
  fmt,
  padding,
}: {
  labels: readonly Printable[];
  values: readonly number[];
  below?: boolean;
  w: number;
  height: number;
  fmt?: FormatOptions;
  padding?: number;
}): BarFrame {
  const ticks = niceTicks(Math.min(0, ...values), Math.max(0, ...values), Math.max(2, Math.round(height / 64)));
  const fmtTick = tickFormat(ticks, fmt);
  const negative = below && values.some((v) => v < 0);
  const { left, x, names } = categoryAxis(labels, { left: tickColumn(ticks, fmtTick), right: w - 4, w, padding });
  const usual = negative ? 64 : 48;
  return { ticks, fmtTick, negative, left, x, names, usual, bottom: Math.max(usual, names.depth + (negative ? 16 : 0) + 8) };
}
