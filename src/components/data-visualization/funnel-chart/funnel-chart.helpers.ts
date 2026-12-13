import type { ChartRow } from '../../../shared/chart.helpers';
import type { FunnelStage } from './funnel-chart.types';

// The sizes of the drawing of a funnel chart.
export const LABEL_CHARS = 24;
export const NAME_SHARE = 0.3;
export const ROW: { readonly [size: string]: number | undefined; readonly md: number } = { sm: 44, md: 56, lg: 68 };
export const TOP = 4;
// The space between the widest bar and the texts at its sides.
export const SIDE_GAP = 12;
// The width of the bar of a stage with a very small value, so it can still be seen.
export const SMALLEST_BAR = 2;

const numberOf = (value: unknown): number | null => (typeof value === 'number' && Number.isFinite(value) ? value : null);

// A share in percent. There is none without both values, or of a whole that is not above zero.
const shareOf = (part: number | null, whole: number | null): number | null => (part === null || whole === null || whole <= 0 ? null : (part / whole) * 100);

/** The stages of the chart from its data, in the order given, with their shares of the first stage and of the stage before. */
export const funnelStages = (data: readonly ChartRow[] | null | undefined): FunnelStage[] => {
  const values = (data ?? []).map(({ value }) => numberOf(value));
  return (data ?? []).map(({ label = '' }, i) => {
    const value = values[i] ?? null;
    return { label, value, ofFirst: i ? shareOf(value, values[0] ?? null) : null, ofBefore: i ? shareOf(value, values[i - 1] ?? null) : null };
  });
};
