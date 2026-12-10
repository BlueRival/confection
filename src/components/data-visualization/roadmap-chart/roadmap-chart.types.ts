// A row that groups bars.
export interface RoadmapLane {
  key: string;
  label: string;
}

// One bar: `start` and `end` are quarters such as `2026-Q4`, and `status` is `planned`, `in-progress`, or `done`.
export interface RoadmapInitiative {
  id: string;
  label: string;
  lane: string;
  start: string;
  end: string;
  status?: string;
}

// The initiatives of one lane's sub-rows: each placed on the first sub-row where it does not overlap.
export interface RoadmapLaneRows {
  lane: RoadmapLane;
  rows: { items: RoadmapInitiative[]; end: number }[];
}

// A lane laid out: where it starts and ends, its initiatives with their top and height, and the lines of its name.
export interface RoadmapBlock {
  lane: RoadmapLane;
  laneTop: number;
  laneBottom: number;
  items: { item: RoadmapInitiative; y: number; h: number }[];
  laneLines: string[];
}

// A bar placed: its box, its row, its index in reading order, its status, and the lines of its name.
export interface RoadmapBar {
  item: RoadmapInitiative;
  boxX: number;
  bw: number;
  by: number;
  bh: number;
  y: number;
  i: number;
  status: string;
  lines: string[];
  showStatus: boolean;
  textTop: number;
}

// The whole drawing `w` px wide.
export interface RoadmapLayout {
  w: number;
  compact: boolean;
  q0: number;
  count: number;
  x0: number;
  x1: number;
  colW: number;
  x: (q: number) => number;
  blocks: RoadmapBlock[];
  bars: RoadmapBar[];
  bottom: number;
}

/** The detail of the event that tells which mark has the focus: its number, and what the data says of it. */
export type RoadmapPointFocus = { index: number } & Partial<RoadmapInitiative>;
