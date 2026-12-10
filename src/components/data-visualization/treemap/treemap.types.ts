import type { ChartPoint } from '../../../shared/chart.helpers';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

// One item of a group: its name and its value.
export interface TreemapLeaf {
  label: string;
  value: number;
}

// A group of tiles with one color. `slot` is the color slot, or 'other' for the combined group. `flat` marks a group made from a flat list (one item).
export interface TreemapGroup {
  label: string;
  leaves: TreemapLeaf[];
  total: number;
  flat: boolean;
  other?: boolean;
  slot: number | 'other';
}

// One tile in reading order: `label` names the item and its group, `name` is the item alone.
export interface TreemapPoint extends ChartPoint {
  name: string;
  group: string;
  slot: number | 'other';
  value: number;
  share: number;
}
