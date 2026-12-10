import type { BurnEnd, BurnLine } from './burn-chart.types';

export const FONT = 12;

const isWeekday = (t: number): boolean => { const d = new Date(t).getUTCDay(); return d !== 0 && d !== 6; };

// An ideal line moves in equal steps on each weekday and stays level on Saturday and Sunday. `ts` are the dates as UTC times.
export function idealValues(ts: readonly number[], from: number, to: number): number[] {
  let worked = 0;
  const done = ts.map((t, i) => { if (i && isWeekday(t)) worked += 1; return worked; });
  const total = done.at(-1) || 1;
  return done.map((n) => from + (to - from) * (n / total));
}

// The last value of a line that is a number, with the index of its date.
export function lastEnd(values: readonly (number | null)[]): BurnEnd | null {
  const i = values.findLastIndex((v) => typeof v === 'number');
  const v = i < 0 ? null : values[i];
  return typeof v === 'number' ? { i, v } : null;
}

// The path of a line over the dates at `xs`. A date with no value lifts the pen, so the line has a gap there.
export function burnPath(line: BurnLine, xs: readonly number[], y: (v: number) => number): string {
  let pen = false;
  return line.values.map((v, i) => {
    if (typeof v !== 'number') { pen = false; return ''; }
    const step = `${pen ? 'L' : 'M'}${(xs[i] ?? 0).toFixed(1)},${y(v).toFixed(1)}`;
    pen = true;
    return step;
  }).join('');
}

// The ends of the actual lines with the place of their labels: a label within 14 px of one already placed is left to the legend, tooltip, and table.
export function labelEnds(ends: readonly { l: BurnLine; end: BurnEnd }[], y: (v: number) => number): { l: BurnLine; end: BurnEnd; ly: number; show: boolean }[] {
  const placed: number[] = [];
  return ends.map((e) => {
    const ly = y(e.end.v);
    const show = !placed.some((q) => Math.abs(q - ly) < 14);
    if (show) placed.push(ly);
    return { ...e, ly, show };
  });
}
