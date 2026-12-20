import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { NAME_LINE } from './stacked-area-chart.helpers';

/**
 * The name of a band at the right of its end at (x, y): up to 2 lines, drawn at `labelY` when it was moved apart from other names, with a short leader
 * from the end to the name when it moved. The same marks as endLabel, with the lines of the name as tspans.
 */
export function bandName({ x, y, labelY, lines }: { x: number; y: number; labelY: number; lines: readonly string[] }): VNode[] {
  const moved = Math.abs(labelY - y) > 1;
  return [
    moved ? <path class="cf-chart-axis__leader" d={`M${x + 6},${y}L${x + 9},${labelY}`}></path> : null,
    <text class="cf-chart-axis__tick" x={x + 12} y={labelY} dy="0.32em" pointer-events="none">
      {lines.map((line, n) => (
        <tspan x={x + 12} dy={n ? NAME_LINE : 0}>
          {line}
        </tspan>
      ))}
    </text>,
  ].filter((node): node is VNode => node !== null);
}
