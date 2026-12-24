import type { TextKey } from '../../../shared/language/english';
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
// neutral. A consumer replaces the list with the `statuses` property. The label and the short form here are keys of the language
// table; the element writes them in the language of the page when it loads.
export const DEFAULT_STATUSES: readonly (MatrixStatus & { readonly label: TextKey; readonly short: TextKey })[] = [
  { key: 'met', label: 'implemented', short: 'met', tone: 'good', shape: 'circle' },
  { key: 'partial', label: 'partlyImplemented', short: 'partial', tone: 'caution', shape: 'triangle' },
  { key: 'unmet', label: 'notImplemented', short: 'notMet', tone: 'bad', shape: 'square' },
  { key: 'na', label: 'notApplicable', short: 'notApplicableShort', tone: 'neutral', shape: 'dash' },
];
