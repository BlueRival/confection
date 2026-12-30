import type { ChartRow } from '../../../shared/chart.helpers';
import type { Rect, TreemapGroup, TreemapLeaf } from './treemap.types';
import { written } from '../../../shared/printable';
import type { FieldValue } from '../../../shared/printable';

export const FONT = 12;
export const HEIGHTS: { readonly [size: string]: number | undefined; readonly md: number } = { sm: 260, md: 380, lg: 500 };
export const MAX_GROUPS = 8;
/** The key of the group that holds the smallest parts, in a path. No label of the data is empty. */
export const COMBINED = '';
export const GROUP_GAP = 4;
export const LEAF_GAP = 2;
export const PAD = 8;
export const LINE = 15;
// A tile name wraps to at most this many lines.
export const NAME_LINES = 2;

// Squarified layout (Bruls, Huizing, and van Wijk): rectangles for `values` (largest first) that fill `rect`, with
// aspect ratios as close to 1 as the order allows.
const worst = (row: readonly number[], side: number): number => {
  const s = row.reduce((a, b) => a + b, 0);
  return Math.max((side * side * Math.max(...row)) / (s * s), (s * s) / (side * side * Math.min(...row)));
};

export function squarify(values: readonly number[], rect: Rect): Rect[] {
  const total = values.reduce((sum, v) => sum + v, 0);
  if (!total || rect.w <= 0 || rect.h <= 0) {
    return values.map(() => ({ x: rect.x, y: rect.y, w: 0, h: 0 }));
  }
  const areas = values.map((v) => (v / total) * rect.w * rect.h);
  const out: Rect[] = [];
  const r = { ...rect };
  let i = 0;
  while (i < areas.length) {
    const side = Math.min(r.w, r.h);
    const row = [areas[i] ?? 0];
    let j = i + 1;
    while (j < areas.length && worst([...row, areas[j] ?? 0], side) <= worst(row, side)) {
      row.push(areas[j] ?? 0);
      j += 1;
    }
    const sum = row.reduce((a, b) => a + b, 0);
    if (r.w >= r.h) {
      const cw = sum / r.h;
      let cy = r.y;
      for (const a of row) {
        out.push({ x: r.x, y: cy, w: cw, h: a / cw });
        cy += a / cw;
      }
      r.x += cw;
      r.w -= cw;
    } else {
      const rh = sum / r.w;
      let cx = r.x;
      for (const a of row) {
        out.push({ x: cx, y: r.y, w: a / rh, h: rh });
        cx += a / rh;
      }
      r.y += rh;
      r.h -= rh;
    }
    i = j;
  }
  return out;
}

const isRow = (value: FieldValue): value is ChartRow =>
  typeof value === 'object' && value !== null && !Array.isArray(value) && !(value instanceof Date);
/** The rows inside a row, at any depth of the data. */
export const childrenOf = ({ children }: ChartRow): ChartRow[] => (Array.isArray(children) ? children.filter(isRow) : []);
const nameOf = ({ label }: ChartRow): string => written(label);

// The value of a row: its own, or the sum of the rows without children under it. A value of zero or less counts as nothing.
function sumOf(row: ChartRow): number {
  let sum = 0;
  const open = [row];
  for (let next = open.pop(); next; next = open.pop()) {
    const children = childrenOf(next);
    open.push(...children);
    sum += children.length === 0 && typeof next.value === 'number' ? Math.max(0, next.value) : 0;
  }
  return sum;
}

// Rows with their values, without those worth nothing, the largest first.
const sorted = (rows: readonly ChartRow[]): { row: ChartRow; value: number }[] =>
  rows
    .map((row) => ({ row, value: sumOf(row) }))
    .filter(({ value }) => value > 0)
    .toSorted((a, b) => b.value - a.value);

const tilesOf = (rows: readonly ChartRow[]): TreemapLeaf[] => sorted(rows).map(({ row, value }) => ({ label: nameOf(row), value }));
const totalOf = (list: readonly { readonly value: number }[]): number => list.reduce((sum, { value }) => sum + value, 0);

/**
 * The groups of one level of the data, the largest first, each with the rows inside it as its tiles. A row without children is a group of one tile. More than
 * MAX_GROUPS groups are combined: the largest stay and the rest become one group, which opens like any other.
 */
export function treemapGroups(rows: readonly ChartRow[], other: string): TreemapGroup[] {
  const list = sorted(rows);
  const kept = list.length > MAX_GROUPS ? list.slice(0, MAX_GROUPS - 1) : list;
  const groups = kept.map(({ row, value }, i): TreemapGroup => {
    const inner = childrenOf(row);
    const label = nameOf(row);
    return {
      label,
      key: label,
      rows: inner,
      leaves: inner.length > 0 ? tilesOf(inner) : [{ label, value }],
      flat: inner.length === 0,
      total: value,
      slot: i + 1,
    };
  });
  const rest = list.slice(kept.length);
  if (rest.length === 0) {
    return groups;
  }
  const inner = rest.map(({ row }) => row);
  return [...groups, { label: other, key: COMBINED, rows: inner, leaves: tilesOf(inner), flat: false, total: totalOf(rest), slot: 'other' }];
}

/** The rows of the group that a path leads to, and the part of the path that the data has. */
export function rowsAt(data: readonly ChartRow[], path: readonly string[]): { readonly rows: readonly ChartRow[]; readonly path: readonly string[] } {
  let rows = data;
  for (const [i, key] of path.entries()) {
    const group = treemapGroups(rows, '').find((one) => one.key === key && !one.flat);
    if (!group) {
      return { rows, path: path.slice(0, i) };
    }
    rows = group.rows;
  }
  return { rows, path };
}
