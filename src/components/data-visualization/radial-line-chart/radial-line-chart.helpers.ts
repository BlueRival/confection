import type { Circle } from '../../../shared/chart-parts/chart-parts.circle';

const PATTERNS = ['solid', 'dashed', 'dotted'] as const;
// A line between two categories is drawn in steps of at most this many degrees, so equal values follow the ring and do not cut inside it.
const STEP_DEGREES = 5;

type Values = readonly (number | null)[];

/** The pattern of a line, by its place in the list of series. */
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
  return pieces.reduce(joined, '');
}

/** Whether no line reaches a value, because both values beside it are missing. Only a dot can show it. */
export function standsAlone(values: Values, i: number): boolean {
  const { length } = values;
  const none = (at: number): boolean => (values[(at + length) % length] ?? null) === null;
  return !none(i) && (length < 2 || (none(i - 1) && none(i + 1)));
}
