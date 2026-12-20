import { keepClear, valueBox } from '../chart-parts/chart-parts.labels';
import type { Box, Path, Point } from '../chart-parts/chart-parts.labels';
import type { BurnEnd, BurnLabelPlace, BurnLabelled, BurnLine } from './burn-chart.types';

export const FONT = 12;

const isWeekday = (t: number): boolean => {
  const d = new Date(t).getUTCDay();
  return d !== 0 && d !== 6;
};

// An ideal line moves in equal steps on each weekday and stays level on Saturday and Sunday. `ts` are the dates as UTC times.
export function idealValues(ts: readonly number[], from: number, to: number): number[] {
  let worked = 0;
  const done = ts.map((t, i) => {
    if (i && isWeekday(t)) {
      worked += 1;
    }
    return worked;
  });
  const total = done.at(-1) || 1;
  return done.map((n) => from + (to - from) * (n / total));
}

// The last value of a line that is a number, with the index of its date.
export function lastEnd(values: readonly (number | null)[]): BurnEnd | null {
  const i = values.findLastIndex((v) => typeof v === 'number');
  const v = i < 0 ? null : values[i];
  return typeof v === 'number' ? { i, v } : null;
}

// The runs of a line over the dates at `xs`, each run as its points in order. A date with no value ends a run, so the line has a gap there.
export function burnRuns(line: BurnLine, xs: readonly number[], y: (v: number) => number): Path[] {
  const runs: Point[][] = [];
  let run: Point[] | null = null;
  line.values.forEach((v, i) => {
    if (typeof v !== 'number') {
      run = null;
      return;
    }
    if (run === null) {
      run = [];
      runs.push(run);
    }
    run.push([xs[i] ?? 0, y(v)]);
  });
  return runs;
}

// The path of a line over the dates at `xs`: the pen lifts between two runs.
export function burnPath(line: BurnLine, xs: readonly number[], y: (v: number) => number): string {
  return burnRuns(line, xs, y)
    .map((run) => run.map(([px, py], i) => `${i ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`).join(''))
    .join('');
}

// The places the label of an end at (cx, cy) can take, in the order they are tried: after the end, above it, and below it. x is where the text is anchored and y
// is its baseline.
const endPlaces = (cx: number, cy: number): BurnLabelPlace[] => [
  { x: cx + 12, y: cy + 4.5, anchor: 'start' },
  { x: cx, y: cy - 14, anchor: 'middle' },
  { x: cx, y: cy + 26, anchor: 'middle' },
];

const inside = (box: Box, bounds: Box): boolean => box.x0 >= bounds.x0 && box.x1 <= bounds.x1 && box.y0 >= bounds.y0 && box.y1 <= bounds.y1;

// What labelEnds needs of the drawing: the pixel of every date and value, the text of a value, the runs of every line, and the box that the labels stay inside.
export interface BurnLabelRoom {
  xs: readonly number[];
  y: (v: number) => number;
  labelOf: (v: number) => string;
  paths: readonly Path[];
  bounds: Box;
}

// The ends of the actual lines with the place of their labels. A label takes the first of its places that is inside the drawing and keeps the label gap from every
// line and from every label placed before it. A label with no such place is left to the legend, tooltip, and table.
export function labelEnds(ends: readonly { l: BurnLine; end: BurnEnd }[], { xs, y, labelOf, paths, bounds }: BurnLabelRoom): BurnLabelled[] {
  const taken: Box[] = [];
  return ends.map((e) => {
    const ly = y(e.end.v);
    const place =
      endPlaces(xs[e.end.i] ?? 0, ly).find((p) => {
        const box = valueBox({ ...p, text: labelOf(e.end.v) });
        return inside(box, bounds) && keepClear([box], { paths, taken })[0] === true;
      }) ?? null;
    if (place !== null) {
      taken.push(valueBox({ ...place, text: labelOf(e.end.v) }));
    }
    return { ...e, ly, place };
  });
}
