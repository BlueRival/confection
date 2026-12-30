import type { ChartPoint, ChartRow } from '../../../shared/chart.helpers';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

// One tile of a group: its name and its value, which is the sum of what is inside it.
export interface TreemapLeaf {
  label: string;
  value: number;
}

// A group of tiles with one color. `key` names it in a path, `rows` is what it opens. `slot` is the chart color, or 'other' for the combined group. `flat` marks a
// group of one tile, which has nothing inside it.
export interface TreemapGroup {
  label: string;
  key: string;
  rows: readonly ChartRow[];
  leaves: TreemapLeaf[];
  total: number;
  flat: boolean;
  slot: number | 'other';
}

// One tile in reading order: `label` names the item and its group, `name` is the item alone.
export interface TreemapPoint extends ChartPoint {
  name: string;
  group: string;
  slot: number | 'other';
  value: number;
  share: number;
  // The key of the group that a press on the tile opens. A tile of a group with nothing inside it has none.
  opens?: string;
}

/** The detail of the event when a group opens or closes: the groups that lead to what shows. */
export interface TreemapPath {
  path: string[];
}
