import { Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { formatValue } from '../../../shared/chart.helpers';
import type { FormatOptions } from '../../../shared/chart.helpers';
import type { NumberFormat } from '../../../shared/setting-types';

export const LARGEST = 24;

// One circle of the size key, with its value.
function keyCircle(r: number, v: number, format: NumberFormat): VNode {
  return (
    <Fragment>
      <svg class="bx-bubble-chart__key-svg" width={2 * r + 2} height={2 * r + 2} viewBox={`0 0 ${2 * r + 2} ${2 * r + 2}`} aria-hidden="true">
        <circle class="bx-bubble-chart__key-circle" cx={r + 1} cy={r + 1} r={r}></circle>
      </svg>
      <span class="bx-bubble-chart__key-value">{formatValue(v, { format, compact: v >= 10000 })}</span>
    </Fragment>
  );
}

// The key of the sizes: a small and a large circle, each with its value.
export function bubbleKey({ max, largest, label, format, fmt }: { max: number; largest: number; label: string; format: NumberFormat; fmt: FormatOptions }): VNode {
  return (
    <span class="bx-bubble-chart__key" part="size-key" role="img"
      aria-label={`Bubble area shows ${label.toLowerCase()}. The largest bubble is ${formatValue(max, fmt)}.`}>
      <span class="bx-bubble-chart__key-title">Area shows {label.toLowerCase()}</span>
      {keyCircle(largest * 0.5, max / 4, format)}{keyCircle(largest, max, format)}
    </span>
  );
}
