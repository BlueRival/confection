import { Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { HALF } from './matrix-grid.helpers';
import type { MatrixStatus } from './matrix-grid.types';

// The symbol of a status, centered at (cx, cy). Each shape has its own silhouette and a mark inside, so the status reads
// without color.
export function symbol({ shape, tone }: Pick<MatrixStatus, 'shape' | 'tone'>, cx: number, cy: number): VNode {
  if (shape === 'dash') {
    return <path class="cf-matrix-grid__mark cf-matrix-grid__mark--neutral" d={`M${cx - 6},${cy}h12`}></path>;
  }
  if (shape === 'triangle') {
    return (
      <Fragment>
        <polygon
          class={`cf-matrix-grid__shape cf-matrix-grid__shape--${tone}`}
          points={`${cx},${cy - HALF - 1} ${cx + HALF + 2},${cy + HALF} ${cx - HALF - 2},${cy + HALF}`}
        ></polygon>
        <path class={`cf-matrix-grid__mark cf-matrix-grid__mark--${tone}`} d={`M${cx},${cy - 3}v4`}></path>
        <circle class={`cf-matrix-grid__dot cf-matrix-grid__dot--${tone}`} cx={cx} cy={cy + 5} r="1.2"></circle>
      </Fragment>
    );
  }
  if (shape === 'square') {
    return (
      <Fragment>
        <rect
          class={`cf-matrix-grid__shape cf-matrix-grid__shape--${tone}`}
          x={cx - HALF}
          y={cy - HALF}
          width={2 * HALF}
          height={2 * HALF}
          rx="3"
        ></rect>
        <path class={`cf-matrix-grid__mark cf-matrix-grid__mark--${tone}`} d={`M${cx - 3.5},${cy - 3.5}l7,7M${cx + 3.5},${cy - 3.5}l-7,7`}></path>
      </Fragment>
    );
  }
  return (
    <Fragment>
      <circle class={`cf-matrix-grid__shape cf-matrix-grid__shape--${tone}`} cx={cx} cy={cy} r={HALF}></circle>
      <path class={`cf-matrix-grid__mark cf-matrix-grid__mark--${tone}`} d={`M${cx - 4},${cy}l3 3.2l5.5 -6.2`}></path>
    </Fragment>
  );
}
