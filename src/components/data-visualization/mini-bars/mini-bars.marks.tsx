import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { formatValue, barPath } from '../../../shared/chart.helpers';
import type { FormatOptions } from '../../../shared/chart.helpers';
import { GAP } from './mini-bars.helpers';
import type { MiniBar } from './mini-bars.types';

export interface BarsLayout {
  w: number;
  plotH: number;
  zero: number;
  span: number;
  mark: number;
  slot: number;
  emphasizeLast: boolean;
  fmt: FormatOptions;
}

// One bar with its title. A gap in the data draws nothing.
export function barMark(b: MiniBar, i: number, last: number, g: BarsLayout): VNode | null {
  if (typeof b.value !== 'number') {
    return null;
  }
  const bh = (Math.abs(b.value) / g.span) * g.plotH;
  const by = b.value >= 0 ? g.zero - bh : g.zero;
  const muted = g.emphasizeLast && i !== last;
  return (
    <path
      class={`cf-mini-bars__bar cf-mini-bars__bar--s${g.slot} ${muted ? 'cf-mini-bars__bar--muted' : ''}`}
      d={barPath(i * (g.mark + GAP), by, g.mark, bh, { down: b.value < 0, radius: Math.min(4, g.mark / 2) })}
    >
      <title>{`${b.label ? `${b.label}: ` : ''}${formatValue(b.value, g.fmt)}`}</title>
    </path>
  );
}

// The line at zero, drawn when a bar goes below it.
export function baseline(w: number, zero: number): VNode {
  return <line class="cf-mini-bars__baseline" x1="0" x2={w} y1={Math.round(zero) + 0.5} y2={Math.round(zero) + 0.5}></line>;
}
