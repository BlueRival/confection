import { formatValue } from '../../../shared/chart.helpers';
import type { ChartRow, FormatOptions } from '../../../shared/chart.helpers';
import type { WaterfallStep } from './waterfall-chart.types';

export const FONT = 13;
export const LABEL_LINE = 14;

// A change carries its sign: +$310K or -$120K.
export const signed = (value: number, opts: FormatOptions): string => `${value > 0 ? '+' : ''}${formatValue(value, opts)}`;

// The bars of a waterfall from its data, each with its start level, end level, and kind. The drawing, the readings, the table, and the summary of a story all read the
// bars from here.
export function waterfallSteps(data: readonly ChartRow[] | null | undefined): WaterfallStep[] {
  let running = 0;
  return (data ?? []).map((d): WaterfallStep => {
    const label = d.label ?? '';
    if (d.total) {
      const end = d.value ?? running;
      running = end;
      return { label, kind: 'total', change: end, start: 0, end };
    }
    const start = running;
    running = start + (d.value ?? 0);
    return { label, kind: (d.value ?? 0) < 0 ? 'decrease' : 'increase', change: d.value ?? 0, start, end: running };
  });
}
