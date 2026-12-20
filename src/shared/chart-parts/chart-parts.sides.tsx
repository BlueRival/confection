// The texts at the two sides of a chart whose shapes sit in the middle: names at the left, and values with their shares at the right.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { GLYPH, formatValue, wrapLabel } from '../chart.helpers';
import { AXIS_GLYPH, FONT, textWidth } from './chart-parts.labels';

const LABEL_CHARS = 24;
const NAME_SHARE = 0.3;
// A bold text is this much wider than a regular one.
const BOLD = 1.1;
/** The space between the widest shape and the texts at its sides. */
export const SIDE_GAP = 12;

/** A share as text. A small share reads "under 1%", because "0%" would say that there is nothing. */
export const shareText = (share: number | null): string =>
  share !== null && share > 0 && share < 0.5 ? 'under 1%' : formatValue(share, { format: 'percent', digits: 0 });

interface SideTexts {
  readonly names: readonly string[];
  readonly values: readonly string[];
  readonly shares: readonly string[];
}
interface SideColumns {
  readonly lines: readonly (readonly string[])[];
  readonly left: number;
  readonly right: number;
}

const widest = (texts: readonly string[], glyph: number = GLYPH): number => Math.max(0, ...texts.map((text) => textWidth(text, FONT, glyph)));

/** The names cut into lines, and the left and right edges of the room between the two columns of texts. */
export function sideColumns(w: number, { names, values, shares }: SideTexts): SideColumns {
  const maxChars = Math.max(6, Math.min(LABEL_CHARS, Math.floor((w * NAME_SHARE) / (FONT * GLYPH))));
  const lines = names.map((name) => wrapLabel(name, maxChars));
  return {
    lines,
    left: widest(lines.flat()) + SIDE_GAP,
    right: w - Math.max(widest(values, AXIS_GLYPH) * BOLD, widest(shares, AXIS_GLYPH)) - SIDE_GAP,
  };
}

/** A name at the left side, centered on y. */
export const sideName = (lines: readonly string[], y: number, active: boolean): VNode => (
  <text class={`cf-chart-axis__category ${active ? 'cf-chart-axis__category--active' : ''}`} x="0" y={y} pointer-events="none">
    {lines.map((line, n) => (
      <tspan x="0" dy={n ? '1.2em' : lines.length > 1 ? '-0.28em' : '0.32em'}>
        {line}
      </tspan>
    ))}
  </text>
);

/** A value at the right side with its share under it, centered on y. An empty share leaves the value alone. */
export const sideValue = ({ value, share }: { value: string; share: string }, x: number, y: number): VNode[] => [
  <text class="cf-chart-axis__value" x={x} y={y} dy={share ? '-0.28em' : '0.32em'} pointer-events="none">
    {value}
  </text>,
  ...(share
    ? [
        <text class="cf-chart-axis__tick" x={x} y={y} dy="1.1em" pointer-events="none">
          {share}
        </text>,
      ]
    : []),
];
