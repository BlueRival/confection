// The lines and the areas of a chart: over its bars, or alone.
import { Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { AXIS_GLYPH, FONT, labelBox, valueBox } from '../../../shared/chart-parts/chart-parts';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import type { Path } from '../../../shared/chart-parts/chart-parts.labels';
import type { Box } from '../../../shared/label-boxes';
import { markOf } from './chart.data';
import { NAME_LINE } from './chart.plot';
import type { Plot, Trace, TraceEnd } from './chart.types';

type Point = readonly [number, number];
type Places = Pick<Plot, 'xs' | 'along'>;

// The points of a line in runs: a missing value ends a run, so the line has a gap there.
function runsOf(values: readonly (number | null)[], { xs, along }: Places): { start: number; points: Point[] }[] {
  const runs: { start: number; points: Point[] }[] = [];
  values.forEach((value, i) => {
    if (value === null) {
      return;
    }
    const point: Point = [nth(xs, i), along(value)];
    const run = runs.at(-1);
    if (run && run.start + run.points.length === i) {
      run.points.push(point);
    } else {
      runs.push({ start: i, points: [point] });
    }
  });
  return runs;
}

/** The lines as paths of pixel points, for the labels that keep clear of them. */
export const pathsOf = (traces: readonly Trace[], places: Places): Path[] =>
  traces.flatMap(({ highs }) => runsOf(highs, places).map(({ points }) => points));

const drawnThrough = (points: readonly Point[]): string => points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L');

/** The fill of each area, from its line down to the one below it, or to zero. */
export const fills = (traces: readonly Trace[], places: Places): VNode[] =>
  traces
    .filter(({ part }) => part.type === 'area')
    .map(({ part, highs, lows }) => {
      const d = runsOf(highs, places).map(({ start, points }) => {
        const floor = points.map(([x], n): Point => [x, places.along(nth(lows, start + n))]);
        return `M${drawnThrough([...points, ...floor.toReversed()])}Z`;
      });
      return <path class={`cf-chart__band cf-chart--${markOf(part.color)}`} d={d.join('')} pointer-events="none"></path>;
    });

export const lines = (traces: readonly Trace[], places: Places): VNode[] =>
  traces.map(({ part, highs }) => (
    <path
      class={`cf-chart__line cf-chart--${markOf(part.color)}`}
      d={runsOf(highs, places)
        .map(({ points }) => `M${drawnThrough(points)}`)
        .join('')}
      pointer-events="none"
    ></path>
  ));

/** A dot with a ring around it, in the color of its line. */
export const dot = (x: number, y: number, color: number | string): VNode => (
  <Fragment>
    <circle class="cf-chart__ring" cx={x} cy={y} r="6" pointer-events="none"></circle>
    <circle class={`cf-chart__dot cf-chart--${markOf(color)}`} cx={x} cy={y} r="4" pointer-events="none"></circle>
  </Fragment>
);

/** The dots on the lines at the label that is read. */
export const activeDots = (traces: readonly Trace[], { xs, along }: Places, i: number): VNode[] =>
  traces.flatMap(({ part, highs }) => {
    const value = highs[i];
    return typeof value === 'number' ? [dot(nth(xs, i), along(value), part.color)] : [];
  });

/** The boxes of the labels at the ends of the lines. */
export const endBoxes = (ends: readonly TraceEnd[]): Box[] =>
  ends.flatMap(({ lines: texts, named, labelX: x, labelY }) =>
    texts.map((text, n) => {
      const y = labelY + 0.32 * FONT + n * NAME_LINE;
      return named ? labelBox({ x, y, text, size: FONT, glyph: AXIS_GLYPH, anchor: 'start' }) : valueBox({ x, y, text, anchor: 'start' });
    }),
  );

/**
 * The end of each line: a dot and its last value, or in a stack the name of the band. Labels that would touch are moved apart, each joined to its line by a leader.
 */
export const endMarks = (ends: readonly TraceEnd[]): VNode[] => [
  ...ends.filter(({ named }) => !named).map(({ part, x, y }) => dot(x, y, part.color)),
  ...ends.map(({ x, y, labelX, labelY, lines: texts, named }) => (
    <Fragment>
      {Math.abs(labelY - y) > 1 ? <path class="cf-chart-axis__leader" d={`M${x + 6},${y}L${labelX - 3},${labelY}`}></path> : null}
      <text class={named ? 'cf-chart-axis__tick' : 'cf-chart-axis__value'} x={labelX} y={labelY} dy="0.32em" pointer-events="none">
        {texts.length === 1
          ? texts[0]
          : texts.map((line, n) => (
              <tspan x={labelX} dy={n ? NAME_LINE : undefined}>
                {line}
              </tspan>
            ))}
      </text>
    </Fragment>
  )),
];
