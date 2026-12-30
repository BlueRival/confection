// What a chart reads from its data: its series, the rows with the pieces of their bars, and the values of its lines and areas.
import { colorClass, formatValue, isSeverity } from '../../../shared/chart.helpers';
import type { ChartRow } from '../../../shared/chart.helpers';
import { areDays } from '../../../shared/chart-parts/chart-parts.labels';
import type { TextKey } from '../../../shared/language/english';
import { dateText } from '../../../shared/language/formats';
import type { Audience } from '../../../shared/language/reader';
import type { BarPiece, ChartGroup, ChartPart, ChartSeries, Drawing, SeriesType, Trace } from './chart.types';

// The most lines that one chart draws before `layout: 'auto'` gives each series a small chart of its own.
const MAX_SINGLE = 4;

/** Whether every label is a day, written as 2026-10-01. The names of days are in an order, so an axis with little room may leave some out. */
export const areDates = (groups: readonly { id: string }[]): boolean => areDays(groups.map(({ id }) => id));

/** The end of the class names of a color: "s3" for slot 3, and the name itself for a severity, a plan, or a sign. */
export const markOf = (color: number | string): string => (typeof color === 'string' && !isSeverity(color) ? color : colorClass(color));

export interface PartOptions {
  series: readonly ChartSeries[];
  type: SeriesType;
  stacked: boolean;
  color: number | 'sign';
}

const slotOf = (color: number): number => Math.min(8, Math.max(1, color));

/**
 * The series as they are drawn. Each keeps the color it names, or takes the slot of its position. With `stacked` the bars stand one on the other, or the areas when
 * the chart has no bar. A chart without series draws the value of each row.
 */
export function partsOf({ series, type, stacked, color }: PartOptions): ChartPart[] {
  if (series.length === 0) {
    return [{ key: '', label: '', type, color: color === 'sign' ? color : slotOf(color), plan: false, stacked: false }];
  }
  const typed = series.map((one) => ({ ...one, plan: one.plan === true, type: one.plan ? ('line' as const) : (one.type ?? type) }));
  const piled = typed.some((one) => one.type === 'bar') ? 'bar' : 'area';
  const piles = stacked && typed.filter((one) => one.type === piled).length > 1;
  return typed.map(({ key, label, type: kind, color: own, plan }, i) => ({
    key,
    label,
    type: kind,
    color: plan ? 'plan' : typeof own === 'string' ? own : slotOf(own ?? i + 1),
    plan,
    stacked: piles && kind === piled,
  }));
}

const KINDS: Readonly<Record<SeriesType, TextKey>> = { bar: 'barChart', line: 'lineChart', area: 'areaChart' };

/** The name of the kind of chart that its series make. */
export function kindOf(parts: readonly ChartPart[]): TextKey {
  const types = new Set(parts.filter(({ plan }) => !plan).map(({ type }) => type));
  const [only] = types;
  return types.size === 1 && only ? KINDS[only] : types.size === 0 ? 'lineChart' : 'comboChart';
}

/** Whether each series gets a small chart of its own: when the page asks for it, or by itself for more lines than one chart can show. */
export const inMultiples = (layout: 'auto' | 'single' | 'multiples', parts: readonly ChartPart[]): boolean =>
  layout === 'multiples' || (layout === 'auto' && parts.length > MAX_SINGLE && parts.every(({ type }) => type === 'line'));

const valueIn = (row: ChartRow, key: string): number | null => {
  const value = key === '' ? row.value : row.values?.[key];
  return typeof value === 'number' ? value : null;
};

// The pieces of one bar, one on the other. A part of a whole is never below zero. A bar whose parts are all zero keeps one of them, which holds its total.
function stackOf(row: ChartRow, bars: readonly ChartPart[]): BarPiece[] {
  const known = bars.flatMap((part) => {
    const value = valueIn(row, part.key);
    return value === null ? [] : [{ part, value: Math.max(0, value) }];
  });
  const filled = known.filter(({ value }) => value > 0);
  const shown = filled.length > 0 ? filled : known.slice(0, 1);
  let sum = 0;
  return shown.map(({ part, value }, i) => {
    const from = sum;
    sum += value;
    return { ...part, slot: 0, value, from, to: sum, first: i === 0, last: i === shown.length - 1 };
  });
}

const signOf = (value: number): string => (value < 0 ? 'negative' : 'positive');

// One bar for each series that has a value.
const sideBySide = (row: ChartRow, bars: readonly ChartPart[]): BarPiece[] =>
  bars.flatMap((part, slot) => {
    const value = valueIn(row, part.key);
    const color = part.color === 'sign' ? signOf(value ?? 0) : part.color;
    return value === null ? [] : [{ ...part, color, slot, value, from: 0, to: value, first: true, last: true }];
  });

const sizeOf = ({ pieces, value }: ChartGroup): number => (pieces.length > 0 ? pieces.reduce((sum, piece) => sum + piece.value, 0) : (value ?? 0));

export interface GroupOptions {
  data: readonly ChartRow[];
  parts: readonly ChartPart[];
  sort: 'none' | 'value';
  reader: Audience;
}

// The value of a row as a whole: its one value, or the total of what is stacked. A row of separate series has none.
function wholeOf(row: ChartRow, parts: readonly ChartPart[]): number | null {
  if (parts[0]?.key === '') {
    return row.value ?? null;
  }
  const piled = parts.filter(({ stacked }) => stacked);
  return piled.length === 0 ? null : piled.reduce((sum, { key }) => sum + Math.max(0, valueIn(row, key) ?? 0), 0);
}

/** The rows in the order they are drawn: the order of the data, or the largest first. */
export function groupsOf({ data, parts, sort, reader }: GroupOptions): ChartGroup[] {
  const bars = parts.filter(({ type }) => type === 'bar');
  const groups = data.map((row): ChartGroup => {
    const id = row.label ?? '';
    return {
      id,
      label: dateText(reader, id, 'shortFull'),
      name: dateText(reader, id, 'short'),
      value: wholeOf(row, parts),
      values: Object.fromEntries(parts.map(({ key }) => [key, valueIn(row, key)])),
      pieces: bars.some(({ stacked }) => stacked) ? stackOf(row, bars) : sideBySide(row, bars),
    };
  });
  return sort === 'value' ? groups.toSorted((a, b) => sizeOf(b) - sizeOf(a)) : groups;
}

/** The lines and the areas. An area of a stack starts at the top of the one before it, and a missing value in it counts as 0. */
export function tracesOf(groups: readonly ChartGroup[], parts: readonly ChartPart[]): Trace[] {
  let below = groups.map(() => 0);
  return parts
    .filter(({ type }) => type !== 'bar')
    .map((part) => {
      if (!part.stacked) {
        return { part, highs: groups.map(({ values }) => values[part.key] ?? null), lows: groups.map(() => 0) };
      }
      const lows = below;
      const highs = groups.map(({ values }, i) => (lows[i] ?? 0) + Math.max(0, values[part.key] ?? 0));
      below = highs;
      return { part, highs, lows };
    });
}

export const numbersIn = (values: readonly (number | null | undefined)[]): number[] => values.filter((v): v is number => typeof v === 'number');

/** The text of a value. A value of 10,000 or more is short in the drawing (`short`), and whole in the tooltip and the table. */
export function valueText({ fmt, signed }: Pick<Drawing, 'fmt' | 'signed'>, value: number | null | undefined, short = false): string {
  const size = Math.abs(value ?? 0);
  return `${signed && (value ?? 0) > 0 ? '+' : ''}${formatValue(value, short ? { ...fmt, compact: size >= 10000 } : fmt)}`;
}

/** The ends of the value axis that every small chart shares, so one can be compared with another. A fixed end wins. */
export function sharedRange({ groups, references, min, max }: Pick<Drawing, 'groups' | 'references' | 'min' | 'max'>): {
  min?: number;
  max?: number;
} {
  const all = [...numbersIn(groups.flatMap(({ values }) => Object.values(values))), ...references.map(({ value }) => value)];
  return all.length === 0 ? { min, max } : { min: min ?? Math.min(0, ...all), max: max ?? Math.max(...all) };
}
