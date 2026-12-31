// The parts of the drawing of a funnel chart.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { barPath, formatValue } from '../../../shared/chart.helpers';
import type { FormatOptions } from '../../../shared/chart.helpers';
import { shadeClass } from '../../../shared/chart-shades';
import type { TooltipAnchor } from '../../../shared/place-tooltip';
import { COLUMN, GAP, slopePath, smoothPath } from './funnel-chart.helpers';
import type { FunnelPlot } from './funnel-chart.types';

type Shape = 'columns' | 'smooth';

const NAME_LINE = 16;
const VALUE_LINE = 26;
const SHARE_LINE = 18;
const HEAD_GAP = 12;
/** The room under the shapes for the loss between two stages. */
export const FOOT = 26;

/** The height of the texts above the stages. */
export const headOf = (lines: readonly (readonly string[])[]): number =>
  Math.max(1, ...lines.map((name) => name.length)) * NAME_LINE + VALUE_LINE + SHARE_LINE + HEAD_GAP;

interface StageTexts {
  readonly name: readonly string[];
  readonly value: string;
  readonly share: string;
  readonly active: boolean;
}

/** The name, the value and the share of a stage above its shape. The values of all stages stand on one line, also under names of one line. */
export const headTexts = ({ name, value, share, active }: StageTexts, x: number, head: number): VNode[] => {
  const line = head - HEAD_GAP - SHARE_LINE;
  return [
    <text
      class={`cf-funnel-chart__name ${active ? 'cf-funnel-chart__name--active' : ''}`}
      y={line - VALUE_LINE - (name.length - 1) * NAME_LINE}
      pointer-events="none"
    >
      {name.map((words, n) => (
        <tspan x={x} dy={n ? NAME_LINE : 0}>
          {words}
        </tspan>
      ))}
    </text>,
    <text class="cf-funnel-chart__value" x={x} y={line - 4} pointer-events="none">
      {value}
    </text>,
    ...(share
      ? [
          <text class="cf-chart-axis__tick" x={x} y={line + SHARE_LINE - 4} pointer-events="none">
            {share}
          </text>,
        ]
      : []),
  ];
};

/** The change from a stage to the next one, such as -36%, under the slope between them. */
export const lossText = (m: FunnelPlot, i: number, { y, shape, options }: { y: number; shape: Shape; options: FormatOptions }): VNode | null => {
  const share = m.stages[i + 1]?.ofBefore ?? null;
  if (share === null) {
    return null;
  }
  const middle = shape === 'smooth' ? (m.step - GAP) / 2 : (m.step * (1 + COLUMN)) / 2;
  const change = Math.round(share - 100);
  const text = formatValue(change, { ...options, format: 'percent', unit: '', digits: 0 });
  return (
    <text class="cf-chart-axis__tick" x={m.start + i * m.step + middle} y={y} text-anchor="middle" pointer-events="none">
      {change > 0 ? `+${text}` : text}
    </text>
  );
};

/** A column that stands on the line of the chart, and the slope to the next one. */
export const columnStage = (m: FunnelPlot, i: number, color: number): VNode[] => {
  const [size, next] = [m.sizes[i] ?? null, m.sizes[i + 1] ?? null];
  const [from, width] = [m.start + i * m.step, m.step * COLUMN];
  // In rows the bar stands in the middle of its row, beside its texts.
  const place = m.turned ? from + (m.step - width) / 2 : from;
  const ends = [place + width, place + m.step] as const;
  return [
    ...(size === null || next === null
      ? []
      : [
          <path
            class={`cf-funnel-chart__slope ${shadeClass(i, m.sizes.length, color)}`}
            d={slopePath(m, ends, [size, next])}
            pointer-events="none"
          ></path>,
        ]),
    ...(size
      ? [
          <path
            class={`cf-funnel-chart__stage ${shadeClass(i, m.sizes.length, color)}`}
            d={m.turned ? barPath(m.base, place, size, width, { horizontal: true }) : barPath(place, m.base - size, width, size)}
            pointer-events="none"
          ></path>,
        ]
      : []),
  ];
};

/** One stage of the smooth shape. */
export const smoothStage = (m: FunnelPlot, i: number, color: number | undefined): VNode | null => {
  const [size, bend, from] = [m.sizes[i], m.bends[i], m.start + i * m.step];
  return size && bend ? (
    <path
      class={`cf-funnel-chart__stage ${shadeClass(i, m.sizes.length, color)}`}
      d={smoothPath(m, [from, from + m.step - GAP], size, bend)}
      pointer-events="none"
    ></path>
  ) : null;
};

/** Where the tooltip of a stage goes. */
export const anchorOf = (m: FunnelPlot, i: number, shape: Shape): TooltipAnchor => {
  const [size, from] = [m.sizes[i] ?? 0, m.start + i * m.step];
  const smooth = shape === 'smooth';
  if (m.turned) {
    return { x: smooth ? m.base : m.base + size / 2, y: from, below: from + m.step, half: size / 2 };
  }
  const width = smooth ? m.step - GAP : m.step * COLUMN;
  return { x: from + width / 2, y: m.base - (smooth ? size / 2 : size), below: smooth ? m.base + size / 2 : m.base, half: width / 2 };
};
