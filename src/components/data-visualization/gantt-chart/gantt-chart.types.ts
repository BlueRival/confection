import type { Box } from '../../../shared/label-boxes';
import type { Audience } from '../../../shared/language/reader';

/** How far a task is. The lanes layout draws it. */
export type GanttStatus = 'planned' | 'in-progress' | 'done';

/** The columns of the lanes layout. */
export type GanttPeriod = 'quarter' | 'month';

// One task: dates are `YYYY-MM-DD`; a milestone has only a start. The lanes layout draws the `status`; a task without one is planned.
export interface GanttTask {
  id: string;
  label: string;
  phase?: string;
  start: string;
  end?: string;
  progress?: number | null;
  dependsOn?: string[];
  milestone?: boolean;
  status?: GanttStatus;
}

// A group of tasks. Its categorical color is its `slot` (1 to 8), or its position.
export interface GanttPhase {
  key?: string;
  label: string;
  slot?: number;
}

export interface GanttPhaseSlot {
  key?: string;
  label: string;
  slot: number;
}

// A row in drawing order: a group row for a phase, or a task row.
export type GanttRowKind = { type: 'group'; phase: GanttPhaseSlot; tasks: GanttTask[] } | { type: 'task'; task: GanttTask; phase: GanttPhaseSlot };

// A placed row: its top and height, the lines of its name, where the name starts, its baseline, its date range (compact charts), and its index in reading order (-1 for a group).
export interface GanttRow {
  r: GanttRowKind;
  top: number;
  height: number;
  lines: string[];
  nameX: number;
  baseline: number;
  range: string;
  index: number;
}

export interface GanttLayout {
  compact: boolean;
  listW: number;
  x0: number;
  x1: number;
  rows: GanttRow[];
  end: number;
}

// The months of the date axis: the first month, the month after the last one, and the cells that carry a label.
export interface GanttTimeline {
  first: number;
  last: number;
  x: (t: number) => number;
  cells: number[];
  cellEnd: (m: number) => number;
  step: number;
  perMonth: number;
}

// What the parts of the drawing share.
export interface GanttFrame {
  w: number;
  reader: Audience;
  compact: boolean;
  x0: number;
  x1: number;
  bottom: number;
  line: GanttTimeline;
  geo: Readonly<Record<string, GanttRow>>;
  barY: (g: GanttRow) => number;
  barH: number;
  boxes: Box[];
  activeIndex: number;
}

/** The detail of the event that tells which mark has the focus: its number, and what the data says of it. */
export type GanttPointFocus = { index: number } & Partial<GanttTask>;
