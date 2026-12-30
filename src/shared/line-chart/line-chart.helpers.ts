import { niceTicks, tickFormat, linearScale, VALUE_FONT, VALUE_GLYPH } from '../chart.helpers';
import type { ChartRow, FormatOptions } from '../chart.helpers';
import { DAY, areDays, nth, time } from '../chart-parts/chart-parts.labels';
import type { Path } from '../chart-parts/chart-parts.labels';
import type { LineSeries } from './line-chart.types';

// The place of each row along the axis: its time when every label is a day, so a missing day leaves a gap, or else one step for each row.
export const placesOf = (rows: readonly ChartRow[]): number[] =>
  areDays(rows.map(({ label }) => label)) ? rows.map(({ label }) => time(label)) : rows.map((_, i) => i * DAY);

export interface ValueAxis {
  ticks: number[];
  axisLo: number;
  axisHi: number;
  fmtTick: (v: number) => string;
}

// The ends of the value axis and its ticks for the values `all`. `min` and `max` fix an end of the axis.
export function valueAxis(
  all: readonly number[],
  { min, max, area, height, fmt }: { min?: number; max?: number; area: boolean; height: number; fmt: FormatOptions },
): ValueAxis {
  const fixedLo = min !== undefined && Number.isFinite(min);
  const fixedHi = max !== undefined && Number.isFinite(max);
  let lo = fixedLo ? min : Math.min(...all);
  let hi = fixedHi ? max : Math.max(...all);
  // A line may start above zero. It starts at zero when the lowest value is a small share of the highest, or for an area.
  if (!fixedLo && (area || (lo >= 0 && lo <= 0.4 * hi))) {
    lo = Math.min(0, lo);
  }
  if (hi <= lo) {
    hi = lo + 1;
  }
  let ticks = niceTicks(lo, hi, Math.max(2, Math.round(height / 64)));
  // A fixed end is the end of the axis itself; the ticks are the clean numbers between the ends.
  if (fixedLo || fixedHi) {
    ticks = ticks.filter((t) => (!fixedLo || t >= lo) && (!fixedHi || t <= hi));
  }
  // One number alone gives no scale.
  if (ticks.length < 2) {
    ticks = [lo, hi];
  }
  return { ticks, axisLo: fixedLo ? lo : nth(ticks, 0), axisHi: fixedHi ? hi : nth(ticks, -1), fmtTick: tickFormat(ticks, fmt) };
}

export interface LastValue {
  i: number;
  v: number;
}

// The last value of each series and the row it is in, or null for a series with no value.
export function lastValuesOf(dates: readonly ChartRow[], series: readonly LineSeries[]): (LastValue | null)[] {
  return series.map((s) => {
    for (let i = dates.length - 1; i >= 0; i--) {
      const v = dates[i]?.values?.[s.key];
      if (typeof v === 'number') {
        return { i, v };
      }
    }
    return null;
  });
}

// The room right of the plot for the end labels: the widest one, and 20 px.
export const endRoom = (last: readonly (LastValue | null)[], labelOf: (v: number) => string): number =>
  Math.max(
    48,
    Math.ceil(Math.max(...last.filter((l): l is LastValue => l !== null).map((l) => labelOf(l.v).length)) * VALUE_FONT * VALUE_GLYPH) + 20,
  );

// The scale of the value axis. A value outside a fixed range is drawn at the edge of the plot.
export function clampedScale(axisLo: number, axisHi: number, [from, to]: readonly [number, number]): (v: number) => number {
  const scaleY = linearScale([axisLo, axisHi], [from, to]);
  return (v) => scaleY(Math.min(axisHi, Math.max(axisLo, v)));
}

// The line of a series as paths of pixel points, one path for each run of values (a missing value breaks the line).
export function pathsOf(dates: readonly ChartRow[], key: string, xs: readonly number[], y: (v: number) => number): Path[] {
  const paths: [number, number][][] = [];
  let pen: [number, number][] | null = null;
  dates.forEach((row, i) => {
    const v = row.values?.[key];
    if (typeof v !== 'number') {
      pen = null;
      return;
    }
    if (!pen) {
      pen = [];
      paths.push(pen);
    }
    pen.push([nth(xs, i), y(v)]);
  });
  return paths;
}

// The `d` of a series line from its paths.
export const pathFor = (paths: readonly Path[]): string =>
  paths.map((path) => path.map(([px, py], n) => `${n ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`).join('')).join('');
