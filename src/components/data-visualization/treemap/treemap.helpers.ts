import type { ChartRow } from '../../../shared/chart.helpers';
import type { Rect, TreemapGroup, TreemapLeaf } from './treemap.types';
import type { Printable } from '../../../shared/printable';

export const FONT = 12;
export const HEIGHTS: { readonly [size: string]: number | undefined; readonly md: number } = { sm: 260, md: 380, lg: 500 };
export const MAX_GROUPS = 8;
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

const isLeaf = <Value>(v: Value): v is Value & { label?: Printable; value?: Printable } => typeof v === 'object' && v !== null;

// The items of a group with a value above zero, largest first.
function leavesOf(g: ChartRow): TreemapLeaf[] {
  const children = Array.isArray(g.children) ? g.children : [{ label: g.label, value: g.value }];
  const leaves: TreemapLeaf[] = [];
  for (const l of children) {
    if (isLeaf(l) && typeof l.value === 'number' && l.value > 0) {
      leaves.push({ label: String(l.label ?? ''), value: l.value });
    }
  }
  return leaves.toSorted((a, b) => b.value - a.value);
}

// Groups, largest first, each with its leaves, largest first and with a slot. A flat list makes each item a group. More than MAX_GROUPS groups
// are combined: the largest stay and the rest become "Other".
export function treemapGroups(data: readonly ChartRow[], other: string): TreemapGroup[] {
  const raw = data
    .map((g) => {
      const leaves = leavesOf(g);
      return { label: g.label ?? '', leaves, flat: !g.children, total: leaves.reduce((sum, l) => sum + l.value, 0), slot: 0 as number | 'other' };
    })
    .filter((g) => g.leaves.length)
    .toSorted((a, b) => b.total - a.total);
  let list: ((typeof raw)[number] & { other?: boolean })[] = raw;
  if (raw.length > MAX_GROUPS) {
    const leaves = raw
      .slice(MAX_GROUPS - 1)
      .flatMap((g) => g.leaves.map((l) => ({ label: g.flat ? l.label : `${l.label}, ${g.label}`, value: l.value })))
      .toSorted((a, b) => b.value - a.value);
    list = [
      ...raw.slice(0, MAX_GROUPS - 1),
      { label: other, leaves, total: leaves.reduce((s, l) => s + l.value, 0), flat: false, other: true, slot: 0 },
    ];
  }
  return list.map((g, i) => ({ ...g, slot: g.other ? 'other' : i + 1 }));
}
