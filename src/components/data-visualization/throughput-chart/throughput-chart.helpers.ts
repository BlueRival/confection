import type { ChartRow } from '../../../shared/chart.helpers';
import type { BarLinePart, BarLineRow } from '../../../shared/combo-chart/combo-chart.types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

// "Sep 7" for the label 2026-09-07; any other label is used as is.
export function axisText(label: unknown): string {
  const m = ISO_DATE.exec(String(label));
  return m ? `${MONTHS[Number(m[2]) - 1] ?? ''} ${Number(m[3])}` : String(label);
}

// "Week of September 7, 2026" for the label 2026-09-07; any other label is used as is.
export function longText(label: unknown): string {
  const m = ISO_DATE.exec(String(label));
  return m ? `Week of ${MONTHS_LONG[Number(m[2]) - 1] ?? ''} ${Number(m[3])}, ${m[1]}` : String(label);
}

// The bars and the rolling average line: the weekly count, and the average of the last `weeks` weeks from the week that has that many weeks of data.
export function throughputRows(data: readonly ChartRow[], weeks: number): BarLineRow[] {
  const n = Math.max(1, weeks);
  return data.map((d, i) => {
    const span = data.slice(i - n + 1, i + 1);
    const average = i >= n - 1 ? span.reduce((sum, r) => sum + Number(r.value), 0) / n : null;
    return { label: d.label ?? '', values: { done: d.value, average } };
  });
}

export const throughputSeries = (itemLabel: string, weeks: number): BarLinePart[] => [
  { key: 'done', label: itemLabel, type: 'bar', slot: 1 },
  { key: 'average', label: `${weeks}-week average`, type: 'line', slot: 2 },
];
