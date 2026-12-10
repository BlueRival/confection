import type { MatrixStatus } from './matrix-grid.types';

export const FONT = 12;
export const GAP = 2;
// The room of a column head that is wrapped. A head that cannot be wrapped whole into 2 lines is turned to read upward, and the room is the length of the longest head.
export const HEADER = 44;
// The font of a column or row label of the chart axis.
export const LABEL_FONT = 13;
export const ROW = 44;
export const HALF = 9;

// The statuses of a compliance matrix. `shape` is circle, triangle, square, or dash, and `tone` is good, caution, bad, or
// neutral. A consumer replaces the list with the `statuses` property.
export const DEFAULT_STATUSES: readonly MatrixStatus[] = [
  { key: 'met', label: 'Implemented', short: 'Met', tone: 'good', shape: 'circle' },
  { key: 'partial', label: 'Partly implemented', short: 'Partial', tone: 'caution', shape: 'triangle' },
  { key: 'unmet', label: 'Not implemented', short: 'Not met', tone: 'bad', shape: 'square' },
  { key: 'na', label: 'Not applicable', short: 'N/A', tone: 'neutral', shape: 'dash' },
];
