// A row that groups bars.
export interface RoadmapLane {
  key: string;
  label: string;
}

/** How far an initiative is. */
export type RoadmapStatus = 'planned' | 'in-progress' | 'done';

// Each status in words, in the language of the page.
export type RoadmapWords = Readonly<Record<RoadmapStatus, string>>;

// One bar: `start` and `end` are quarters such as `2026-Q4`, and a bar without a `status` is planned.
export interface RoadmapInitiative {
  id: string;
  label: string;
  lane: string;
  start: string;
  end: string;
  status?: RoadmapStatus;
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
  status: RoadmapStatus;
  // The status in words, in the language of the page.
  word: string;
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
