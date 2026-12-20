// The two facts every chart label rule rests on. This module imports nothing, so the base class of the charts and the shared chart parts can both use it.

// A box on a chart: its left, top, right, and bottom edges.
export interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

// The clear space, in px, between a label and any other label or line.
export const LABEL_GAP = 6;

// Whether two boxes ({ x0, y0, x1, y1 }) are closer than `gap` to each other.
export const boxesTouch = (a: Box, b: Box, gap: number = LABEL_GAP): boolean =>
  a.x0 < b.x1 + gap && b.x0 < a.x1 + gap && a.y0 < b.y1 + gap && b.y0 < a.y1 + gap;
