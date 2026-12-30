import type { GanttStatus, GanttTask } from './gantt-chart.types';

// A row that groups bars: a phase that has a key.
export interface Lane {
  key: string;
  label: string;
}

// Each status in words, in the language of the page.
export type LaneWords = Readonly<Record<GanttStatus, string>>;

// One bar: a task in a lane, with the first and the last period that it covers, as numbers (lanes.ts says how a period is counted).
export interface LaneItem {
  task: GanttTask;
  lane: string;
  from: number;
  to: number;
}

// The bars of one lane's sub-rows: each placed on the first sub-row where it does not overlap.
export interface LaneRows {
  lane: Lane;
  rows: { items: LaneItem[]; end: number }[];
}

// A lane laid out: where it starts and ends, its bars with their top and height, and the lines of its name.
export interface LaneBlock {
  lane: Lane;
  laneTop: number;
  laneBottom: number;
  items: { item: LaneItem; y: number; h: number }[];
  laneLines: string[];
}

// A bar placed: its box, its row, its index in reading order, its status, and the lines of its name.
export interface LaneBar {
  item: LaneItem;
  boxX: number;
  bw: number;
  by: number;
  bh: number;
  y: number;
  i: number;
  status: GanttStatus;
  // The status in words, in the language of the page.
  word: string;
  lines: string[];
  showStatus: boolean;
  textTop: number;
}

// The periods of the columns: how many make a year (4 quarters or 12 months), and the short name of one, such as Q4 or Oct.
export interface LanePeriods {
  readonly per: number;
  readonly short: (p: number) => string;
}

// The whole drawing `w` px wide.
export interface LaneLayout extends LanePeriods {
  w: number;
  compact: boolean;
  p0: number;
  count: number;
  x0: number;
  x1: number;
  colW: number;
  x: (p: number) => number;
  blocks: LaneBlock[];
  bars: LaneBar[];
  bottom: number;
}
