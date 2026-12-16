import type { TextKey } from '../../../shared/language/english';
import type { ChartRow } from '../../../shared/chart.helpers';

export const BLOCK = 36;
export const GAP = 2;
export const PITCH = 8;
export const STRIDE = BLOCK + 30;

// Height of a block as a share of the strip height. The shape carries the status where color does not.
// The label is a key of the language table.
export const STATUS: { readonly [status: string]: { readonly label: TextKey; readonly share: number } } = {
  operational: { label: 'operational', share: 1 },
  degraded: { label: 'degraded', share: 0.62 },
  outage: { label: 'outage', share: 0.3 },
  nodata: { label: 'noData', share: 1 },
};

// The status of a day: a name in STATUS, or nodata for any other value.
export const statusOf = (d: ChartRow): string => (typeof d.status === 'string' && Object.hasOwn(STATUS, d.status) ? d.status : 'nodata');
export const statusLabel = (d: ChartRow): TextKey => STATUS[statusOf(d)]?.label ?? 'noData';
