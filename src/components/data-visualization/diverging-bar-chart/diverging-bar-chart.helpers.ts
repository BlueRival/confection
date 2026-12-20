import { formatValue } from '../../../shared/chart.helpers';
import type { FormatOptions } from '../../../shared/chart.helpers';

export const FONT = 13;
export const LABEL_CHARS = 24;
export const ROW: { readonly [size: string]: number | undefined; readonly md: number } = { sm: 36, md: 44, lg: 52 };
export const TOP = 8;
export const AXIS_BAND = 30;
export const FEW_BARS = 12;

export const signed = (value: number | null | undefined, opts: FormatOptions): string => `${(value ?? 0) > 0 ? '+' : ''}${formatValue(value, opts)}`;

// A horizontal bar that grows left from the zero line at x, with the 4 px rounded end on the left.
export const leftBarPath = (x: number, y: number, w: number, h: number, radius = 4): string => {
  const r = Math.min(radius, h / 2, w);
  if (w <= 0) {
    return '';
  }
  return `M${x},${y}H${x - w + r}Q${x - w},${y} ${x - w},${y + r}V${y + h - r}Q${x - w},${y + h} ${x - w + r},${y + h}H${x}Z`;
};
