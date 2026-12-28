import { Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';

// The ring and the dot at the end of the line.
export function endMarks(cx: number, cy: number, slot: number): VNode {
  return (
    <Fragment>
      <circle class="cf-sparkline__ring" cx={cx} cy={cy} r="6"></circle>
      <circle class={`cf-sparkline__dot cf-sparkline__dot--s${slot}`} cx={cx} cy={cy} r="4"></circle>
    </Fragment>
  );
}

// A level line across the whole drawing: an end of a fixed scale, or the target.
export function levelMark(w: number, y: number, name: 'scale' | 'target'): VNode {
  const at = Math.round(y) + 0.5;
  return <line class={`cf-sparkline__${name}`} x1="0" x2={w} y1={at} y2={at}></line>;
}

// The area under the line, closed down to `floor` at the last and first points, and the line itself.
export function lineMarks({
  d,
  area,
  slot,
  lastX,
  firstX,
  floor,
}: {
  d: string;
  area: boolean;
  slot: number;
  lastX: number;
  firstX: number;
  floor: string;
}): VNode {
  return (
    <Fragment>
      {area ? (
        <path class={`cf-sparkline__area cf-sparkline__area--s${slot}`} d={`${d}L${lastX.toFixed(1)},${floor}L${firstX.toFixed(1)},${floor}Z`}></path>
      ) : null}
      <path class={`cf-sparkline__line cf-sparkline__line--s${slot}`} d={d}></path>
    </Fragment>
  );
}

// The drawing: an image with a name, or hidden from assistive technology when decorative.
export function sparkSvg({
  w,
  plotH,
  label,
  decorative,
  children,
}: {
  w: number;
  plotH: number;
  label: string;
  decorative: boolean;
  children?: VNode[];
}): VNode {
  return (
    <svg
      class="cf-sparkline__svg"
      part="svg"
      width={w}
      height={plotH}
      viewBox={children ? `0 0 ${w} ${plotH}` : undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? 'true' : undefined}
    >
      {children}
    </svg>
  );
}
