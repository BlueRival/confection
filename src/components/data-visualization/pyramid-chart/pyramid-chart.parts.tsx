// The texts of a pyramid chart.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { SHARE_GAP, TEXT_LINE } from './pyramid-chart.helpers';
import type { AmountText, LevelTexts, Outline } from './pyramid-chart.types';

const amount = ({ value, share }: AmountText): VNode[] => [<tspan>{value}</tspan>, ...(share ? [<tspan dx={SHARE_GAP}>{share}</tspan>] : [])];

/** The name of a level beside it, with its amount, and with its parts when they have no room on their shapes. Centered on y. */
export const sideTexts = ({ name, parts, ...whole }: LevelTexts, [x, y]: readonly [number, number], inside: boolean): VNode[] => {
  const beside = inside ? [] : parts;
  const first = y - ((name.length + beside.length) * TEXT_LINE) / 2 + 5;
  const line = (i: number): number => first + i * TEXT_LINE;
  return [
    ...name.map((words, i) => (
      <text class="cf-pyramid-chart__name" x={x} y={line(i)} pointer-events="none">
        {words}
      </text>
    )),
    <text class="cf-pyramid-chart__value" x={x} y={line(name.length)} pointer-events="none">
      {amount(whole)}
    </text>,
    ...beside.map((part, i) => (
      <text class="cf-pyramid-chart__value" x={x} y={line(name.length + 1 + i)} pointer-events="none">
        <tspan>{part.label}</tspan>
        <tspan dx={SHARE_GAP}>{part.value}</tspan>
      </text>
    )),
  ];
};

/** The name and the amount of a part, on its shape. */
export const insideTexts = ({ label, ...part }: LevelTexts['parts'][number], { y0, y1, a0, b0, a1, b1 }: Outline, ink: string): VNode => {
  const [x, y] = [(a0 + b0 + a1 + b1) / 4, (y0 + y1) / 2];
  return (
    <text class={`cf-pyramid-chart__inside ${ink}`} text-anchor="middle" pointer-events="none">
      <tspan class="cf-pyramid-chart__inside-name" x={x} y={y - TEXT_LINE / 2 + 5}>
        {label}
      </tspan>
      <tspan x={x} y={y + TEXT_LINE / 2 + 5}>
        {amount(part)}
      </tspan>
    </text>
  );
};
