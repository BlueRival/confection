import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import type { ScatterGroup } from './scatter-plot.types';

// One mark at (x, y). The circle, square, triangle, and diamond are the same size to the eye.
export function scatterMark(g: ScatterGroup, r: number, x: number, y: number): VNode {
  const cls = `cf-scatter-plot__mark cf-scatter-plot__mark--${g.other ? 'other' : `s${g.color}`}`;
  if (g.shape === 'square') {
    return <rect class={cls} x={x - r + 0.5} y={y - r + 0.5} width={2 * r - 1} height={2 * r - 1} rx="1"></rect>;
  }
  if (g.shape === 'triangle') {
    return <polygon class={cls} points={`${x},${y - r - 1} ${x + r + 1},${y + r} ${x - r - 1},${y + r}`}></polygon>;
  }
  if (g.shape === 'diamond') {
    return <polygon class={cls} points={`${x},${y - r - 2} ${x + r + 2},${y} ${x},${y + r + 2} ${x - r - 2},${y}`}></polygon>;
  }
  return <circle class={cls} cx={x} cy={y} r={r}></circle>;
}

// The legend of the groups, as a list with a swatch of the color and the shape of each.
export function groupLegend(groups: readonly ScatterGroup[], title: string, key: VNode | null): VNode {
  return (
    <ul class="cf-legend" part="legend" role="list" aria-label={title}>
      {groups.length > 1
        ? groups.map((g) => (
            <li class="cf-legend__item">
              <span
                class={`cf-legend__swatch ${g.other ? 'cf-scatter-plot__swatch--neutral' : `cf-legend__swatch--${g.color}`} ${g.shape === 'circle' ? 'cf-legend__swatch--dot' : ''} ${g.shape === 'triangle' || g.shape === 'diamond' ? `cf-scatter-plot__swatch--${g.shape}` : ''}`}
                aria-hidden="true"
              ></span>
              <span class="cf-legend__label">{g.label}</span>
            </li>
          ))
        : null}
      {key ? <li class="cf-legend__item">{key}</li> : null}
    </ul>
  );
}
