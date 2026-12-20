import { dateText } from '../../../shared/language/formats';
import { textOf } from '../../../shared/language/language';
import type { Printable } from '../../../shared/printable';
import type { ChartRow } from '../../../shared/chart.helpers';
import type { BarLinePart, BarLineRow } from '../../../shared/combo-chart/combo-chart.types';

// "Sep 7" for the label 2026-09-07 in English; any other label is used as is.
export const axisText = (label: Printable, language: string): string => dateText(language, label, 'short');

// "Week of September 7, 2026" for the label 2026-09-07 in English; any other label is used as is.
export function longText(label: Printable, language: string): string {
  const text = dateText(language, label, 'long');
  return text === String(label) ? text : textOf(language, 'weekOf', { date: text });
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

export const throughputSeries = (itemLabel: string, weeks: number, language: string): BarLinePart[] => [
  { key: 'done', label: itemLabel, type: 'bar', slot: 1 },
  { key: 'average', label: textOf(language, 'weeksAverage', { weeks }), type: 'line', slot: 2 },
];
