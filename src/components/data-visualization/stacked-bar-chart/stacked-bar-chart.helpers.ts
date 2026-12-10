import type { ChartRow } from '../../../shared/chart.helpers';
import type { Segment, StackPart, StackPoint, StackSeries, StackSpan } from './stacked-bar-chart.types';

export const FONT = 13;
export const ROW: { readonly [size: string]: number | undefined; readonly md: number } = { sm: 36, md: 44, lg: 52 };
export const TOP = 8;
export const AXIS_BAND = 30;
export const GAP = 2;
export const SEGMENT_PADDING = 6;
// The gold slot takes a dark label; every other slot takes a white one.
export const DARK_LABEL_SLOT = 4;

// Each series keeps the color slot it names, or the slot of its position when it names none.
export const partsOf = (series: readonly StackSeries[]): StackPart[] => series.map((s, i) => ({ key: s.key, label: s.label, color: s.color ?? i + 1 }));

// The bars in display order, largest total first unless sort is "none".
export function stackPoints(data: readonly ChartRow[], parts: readonly StackPart[], sort: string): StackPoint[] {
  const rows = data.map((d): StackPoint => {
    const segments: Segment[] = parts.map((p) => ({ ...p, value: Math.max(0, d.values?.[p.key] ?? 0) }));
    return { label: d.label ?? '', value: segments.reduce((sum, s) => sum + s.value, 0), segments };
  });
  return sort === 'none' ? rows : rows.sort((a, b) => b.value - a.value);
}

// The parts of a bar that have a value, each with the values it runs from and to, from the start of the bar.
export function spansOf(point: StackPoint): StackSpan[] {
  const shown = point.segments.filter((s) => s.value > 0);
  let cum = 0;
  return shown.map((segment, index) => {
    const from = cum;
    cum += segment.value;
    return { segment, from, to: cum, index, count: shown.length };
  });
}
