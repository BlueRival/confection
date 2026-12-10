import type { ChartRow } from '../../../shared/chart.helpers';

export const BLOCK = 36;
export const GAP = 2;
export const PITCH = 8;
export const STRIDE = BLOCK + 30;

// Height of a block as a share of the strip height. The shape carries the status where color does not.
export const STATUS: { readonly [status: string]: { readonly label: string; readonly share: number } } = {
  operational: { label: 'Operational', share: 1 },
  degraded: { label: 'Degraded', share: 0.62 },
  outage: { label: 'Outage', share: 0.3 },
  nodata: { label: 'No data', share: 1 },
};

// The status of a day: a name in STATUS, or nodata for any other value.
export const statusOf = (d: ChartRow): string => (typeof d.status === 'string' && Object.hasOwn(STATUS, d.status) ? d.status : 'nodata');
export const statusLabel = (d: ChartRow): string => STATUS[statusOf(d)]?.label ?? 'No data';
