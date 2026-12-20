import type { ChartRow } from '../chart.helpers';
import type { LegendItem } from '../../components/data-visualization/interactive-legend/interactive-legend.types';
import type { MarkAt, ScatterGroup, ScatterGroupInput, ScatterItem, ScatterShape } from './scatter-plot.types';

export const FONT = 12;
export const SHAPES: readonly ScatterShape[] = ['circle', 'square', 'triangle', 'diamond'];
// A pointer within this many pixels of a mark reads the nearest mark.
export const REACH = 36;
// How far a mark reaches past its radius: the diamond does, by 2 px.
export const MARK_REACH = 2;

/** The names of the groups the chart makes itself: `all` when there are no groups, `other` for the groups past the third. */
export interface GroupNames {
  readonly all: string;
  readonly other: string;
}

// The groups as drawn: the first 3, then one "Other" for the rest. Without groups, one group holds every mark.
export function groupListOf(groups: readonly (ScatterGroupInput | null | undefined)[], names: GroupNames): ScatterGroup[] {
  const given = groups.filter((g): g is ScatterGroupInput => Boolean(g));
  if (!given.length) {
    return [{ key: '_all', label: names.all, slot: 1, shape: 'circle', single: true }];
  }
  const list: ScatterGroup[] = given.slice(0, 3).map((g, i) => ({ ...g, slot: g.slot ?? i + 1, shape: SHAPES[i] ?? 'circle' }));
  if (given.length > 3) {
    list.push({ key: '_other', label: names.other, shape: 'diamond', other: true, members: given.slice(3).map((g) => g.key) });
  }
  return list;
}

// The group that draws a mark: the one it names, the "Other" that holds it, or the first.
export function groupFor(list: readonly ScatterGroup[], group: ChartRow[string]): ScatterGroup {
  const found =
    list.find((g) => g.key === group) ??
    list.find((g) => typeof group === 'string' && g.members?.includes(group)) ??
    list.find((g) => g.other) ??
    list[0];
  return found ?? { key: '_all', label: '', shape: 'circle' };
}

const num = (value: ChartRow[string]): number => (typeof value === 'number' ? value : Number(value));

// The marks of the rows, with their numbers read from the row.
export const itemsOf = (rows: readonly ChartRow[]): ScatterItem[] =>
  rows.map((row) => ({
    id: row.id,
    label: row.label ?? '',
    x: num(row.x),
    y: num(row.y),
    size: typeof row.size === 'number' ? row.size : undefined,
    group: row.group,
    row,
  }));

// The index of the mark nearest to (x, y) within reach, or -1.
export function nearestMark(marks: readonly MarkAt[], x: number, y: number): number {
  let best = -1;
  let bestDistance = REACH;
  marks.forEach(([px, py, r], i) => {
    const d = Math.hypot(px - x, py - y) - Math.max(0, r - 12);
    if (d < bestDistance) {
      best = i;
      bestDistance = d;
    }
  });
  return best;
}

export const legendItemsOf = (list: readonly ScatterGroup[]): LegendItem[] =>
  list.map((g) => ({
    key: g.key,
    label: g.label,
    slot: g.slot,
    shape: g.shape === 'circle' ? 'dot' : g.shape,
    tone: g.other ? 'neutral' : undefined,
  }));
