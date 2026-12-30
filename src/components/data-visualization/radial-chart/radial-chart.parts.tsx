// The marks of a radial chart: its bars, its lines, the spokes behind the lines, and the key of a series in the legend and the tooltip.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { barPath } from '../../../shared/chart.helpers';
import type { Circle } from '../../../shared/chart-parts/chart-parts.circle';
import { barWidth, linePath, patternOf, standsAlone, turnOf } from './radial-chart.helpers';
import type { RadialPart } from './radial-chart.types';

const DOT = 5;

type Values = readonly (number | null)[];
interface Mark {
  readonly part: RadialPart;
  /** The category that is read, or -1. */
  readonly active: number;
}

const colorClass = ({ color }: RadialPart): string => `cf-radial-chart__series--s${color}`;
const lineClass = ({ place }: RadialPart): string => `cf-radial-chart__line cf-radial-chart__line--${patternOf(place)}`;

/** The key of a series: a square for bars, and the line itself, with its pattern, for a line. */
export const radialKey = (part: RadialPart): VNode => (
  <svg class={`cf-radial-chart__key ${colorClass(part)}`} width="26" height="12" viewBox="0 0 26 12" aria-hidden="true">
    {part.type === 'bar' ? (
      <rect class="cf-radial-chart__bar" x="7" y="0" width="12" height="12" rx="2"></rect>
    ) : (
      <path class={lineClass(part)} d="M0,6L26,6"></path>
    )}
  </svg>
);

/** The bars of a series. Each is drawn straight up and then turned. It starts at the ring of zero, and goes inward when its value is below zero. */
export function radialBars(circle: Circle, values: Values, { part, active, bars }: Mark & { readonly bars: number }): VNode {
  const { cx, cy, hole, radius } = circle;
  const mark = barWidth(hole, values.length, bars);
  const x = cx + (part.place - bars / 2) * mark;
  const width = bars > 1 ? mark - 1 : mark;
  return (
    <g class={colorClass(part)} pointer-events="none">
      {values.map((value, i) => {
        if (!value) {
          return null;
        }
        const [near, far] = [radius(Math.min(0, value)), radius(Math.max(0, value))];
        return (
          <path
            class={`cf-radial-chart__bar ${i === active ? 'cf-radial-chart__bar--active' : ''}`}
            d={barPath(x, cy - far, width, far - near, { down: value < 0 })}
            transform={turnOf(circle, i)}
          ></path>
        );
      })}
    </g>
  );
}

/** The line of a series, with a dot at the category that is read and at a value that no line reaches. */
export const radialLine = (circle: Circle, values: Values, { part, active }: Mark): VNode => (
  <g class={colorClass(part)} pointer-events="none">
    <path class={lineClass(part)} d={linePath(circle, values)}></path>
    {values.map((value, i) => {
      if (value === null || (i !== active && !standsAlone(values, i))) {
        return null;
      }
      const [cx, cy] = circle.at(i, circle.radius(value));
      return <circle class="cf-radial-chart__dot" cx={cx} cy={cy} r={DOT}></circle>;
    })}
  </g>
);

/** The spokes of the categories that have a name, and of the one that is read. */
export const radialSpokes = ({ at, hole, outer, labels }: Circle, active: number): (VNode | null)[] =>
  labels.map(({ shown }, i) => {
    if (!shown && i !== active) {
      return null;
    }
    const [[x1, y1], [x2, y2]] = [at(i, hole), at(i, outer)];
    return <line class={`cf-radial-chart__spoke ${i === active ? 'cf-radial-chart__spoke--active' : ''}`} x1={x1} y1={y1} x2={x2} y2={y2}></line>;
  });
