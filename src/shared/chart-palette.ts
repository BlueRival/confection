// The set of colors that a chart draws with when it names one: every color that a chart reads is pointed at the color of that set.
import type { ChartPalette } from './setting-types';

const upTo = (name: string, count: number): string[] => Array.from({ length: count }, (_, i) => `${name}-${i + 1}`);

const COLORS: readonly string[] = [
  ...upTo('categorical', 8),
  ...upTo('on-categorical', 8),
  ...upTo('scale', 9),
  ...['good', 'caution', 'serious', 'bad', 'info', 'neutral'].map((state) => `status-${state}`),
  'direction-up',
  'direction-down',
];

/** The custom properties for the element around a drawing. Without a set, the drawing takes the colors of the config or of a chart around it. */
export const paletteStyle = (palette: ChartPalette | undefined): Record<string, string> =>
  palette === undefined
    ? {}
    : Object.fromEntries(COLORS.map((color) => [`--cf-color-dataviz-${color}`, `var(--cf-color-dataviz-palette-${palette}-${color})`]));
