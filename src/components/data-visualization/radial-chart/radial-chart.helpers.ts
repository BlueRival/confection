import type { ChartRow } from '../../../shared/chart.helpers';
import type { Circle } from '../../../shared/chart-parts/chart-parts.circle';
import type { RadialPart, RadialSeries, RadialType } from './radial-chart.types';

const COLORS = 8;
const WIDEST = 24;
// The space between two bars at the inner circle, where they are closest.
const GAP = 2;

const PATTERNS = ['solid', 'dashed', 'dotted'] as const;
// A line between two categories is drawn in steps of at most this many degrees, so equal values follow the ring and do not cut inside it.
const STEP_DEGREES = 5;

type Values = readonly (number | null)[];

const colorOf = (color: number): number => Math.min(COLORS, Math.max(1, color));

/** The series as they are drawn. A chart without series draws the value of each row. */
export function partsOf(series: readonly RadialSeries[], type: RadialType, color: number): RadialPart[] {
  if (series.length === 0) {
    return [{ key: '', label: '', type, color: colorOf(color), place: 0 }];
  }
  const typed = series.map((one, i) => ({ ...one, type: one.type ?? type, color: colorOf(one.color ?? (i % COLORS) + 1) }));
  return typed.map((one, i) => ({ ...one, place: typed.slice(0, i).filter((other) => other.type === one.type).length }));
}

/** The value of a series in a row. What is not a number is no data. */
export function valueIn(row: ChartRow, key: string): number | null {
  const value = key === '' ? row.value : row.values?.[key];
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

/** The width of one bar of a category: the inner circle has room for all of them, so bars never touch, and none is wider than a column of a `chart`. */
export const barWidth = (hole: number, categories: number, bars: number): number =>
  Math.max(1, Math.min(WIDEST, (2 * hole * Math.sin(Math.PI / Math.max(2, categories)) - GAP) / Math.max(1, bars)));

/** How a bar that is drawn straight up from the center turns to its category, in degrees. */
export const turnOf = ({ cx, cy, labels }: Circle, category: number): string => `rotate(${(360 * category) / labels.length} ${cx} ${cy})`;

/** The pattern of a line, by its place among the lines. */
export const patternOf = (place: number): string => PATTERNS[place % PATTERNS.length] ?? 'solid';

// The points from one category to the next one. The radius changes evenly with the angle.
function arc({ at, radius }: Circle, from: number, values: readonly [number, number], count: number): string {
  const [start, end] = [radius(values[0]), radius(values[1])];
  const steps = Math.ceil(360 / count / STEP_DEGREES);
  return Array.from({ length: steps + 1 }, (_, k) => {
    const [x, y] = at(from + k / steps, start + ((end - start) * k) / steps);
    return `${k ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`;
  }).join('');
}

// A piece that starts where the piece before it ended goes on with the same line.
const joined = (path: string, piece: string): string => {
  const [start = '', ...rest] = piece.split('L');
  return path.endsWith(start.replace('M', 'L')) ? `${path}${rest.map((point) => `L${point}`).join('')}` : `${path}${piece}`;
};

/** The line of a series around the circle. It closes from the last category to the first, and it is broken where a value is missing. */
export function linePath(circle: Circle, values: Values): string {
  const pieces = values.flatMap((value, i) => {
    const next = values[(i + 1) % values.length] ?? null;
    return value === null || next === null || values.length < 2 ? [] : [arc(circle, i, [value, next], values.length)];
  });
  return pieces.reduce((path, piece) => joined(path, piece), '');
}

/** Whether no line reaches a value, because both values beside it are missing. Only a dot can show it. */
export function standsAlone(values: Values, i: number): boolean {
  const { length } = values;
  const none = (at: number): boolean => (values[(at + length) % length] ?? null) === null;
  return !none(i) && (length < 2 || (none(i - 1) && none(i + 1)));
}
