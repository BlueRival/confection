import type { StripStep } from '../../../shared/setting-types';

// How the blocks wrap: the blocks in each row and the number of rows, and the measures of a row. A strip of many rows is dense: its rows are low, and
// the name of a row stands before it.
export interface StripLayout {
  perRow: number;
  rows: number;
  // The room before the blocks, for the names of dense rows.
  gutter: number;
  // The height of a block, and the distance from one row to the next.
  block: number;
  stride: number;
}

// A time span: from its first moment up to its end, which is no longer part of it, in milliseconds.
export interface Span {
  readonly from: number;
  readonly to: number;
}

// One range of the data that can be drawn.
export interface StripRange extends Span {
  readonly status: string;
  readonly note: string;
  // Whether the range has no end in the data: it still goes on.
  readonly ongoing: boolean;
}

// One block of the strip, with the ranges that touch it, the worst first.
export interface StripBlock extends Span {
  readonly status: string;
  readonly ranges: readonly StripRange[];
}

// What the strip shows now: the blocks of a period, each one step long.
export interface StripView extends Span {
  readonly step: StripStep;
}

/** The detail of `cf-open`: the blocks that lead to the period that is open, and that period. */
export interface StripPeriod {
  path: string[];
  start: string;
  end: string;
  step: StripStep;
}
