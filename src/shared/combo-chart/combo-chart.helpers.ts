import type { BarLinePart, BarLineRow, BarLineSeries, LineEnd } from './combo-chart.types';

export const FONT = 13;
export const FEW_BARS = 8;
export const BAR_GAP = 2;

// [{ key, label, type: 'bar' | 'line', slot }]. A series takes the slot it names, or the slot of its position.
export const partsOf = (series: readonly BarLineSeries[]): BarLinePart[] =>
  series.map((s, i) => ({ key: s.key, label: s.label, type: s.type === 'line' ? 'line' : 'bar', slot: Math.min(8, Math.max(1, s.slot ?? i + 1)) }));

// The value of a series in a row, or null when the row has no number for it.
export function valueOf(row: BarLineRow, s: BarLinePart): number | null {
  const v = row.values?.[s.key];
  return typeof v === 'number' ? v : null;
}

// The last row that has a value for the series, with that value.
export function lastOf(rows: readonly BarLineRow[], s: BarLinePart): LineEnd | null {
  const i = rows.findLastIndex((r) => valueOf(r, s) !== null);
  const v = i < 0 ? null : valueOf(rows[i] ?? { label: '' }, s);
  return v === null ? null : { i, v };
}

// The line of a series as paths of pixel points, one path for each run of values (a missing value breaks a line).
export function pathsOf(rows: readonly BarLineRow[], s: BarLinePart, x: (i: number) => number, y: (v: number) => number): [number, number][][] {
  const paths: [number, number][][] = [];
  let pen: [number, number][] | null = null;
  rows.forEach((r, i) => {
    const v = valueOf(r, s);
    if (v === null) {
      pen = null;
      return;
    }
    if (!pen) {
      pen = [];
      paths.push(pen);
    }
    pen.push([x(i), y(v)]);
  });
  return paths;
}

// The path text of a series: a run of values is M then L, a gap starts a new M.
export const pathText = (paths: readonly (readonly [number, number][])[]): string =>
  paths.map((path) => path.map(([px, py], n) => `${n ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`).join('')).join('');
