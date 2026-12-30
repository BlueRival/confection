// The small version of a chart: its bars, lines and areas in the height of a line of text, with no axes.
import { Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { bandScale, barPath, linearScale } from '../../../shared/chart.helpers';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import { textOf } from '../../../shared/language/language';
import { markOf, numbersIn, valueText } from './chart.data';
import { boxOfPiece, referenceText } from './chart.helpers';
import { GAP, fixedEnds, placeScale, placesOf, standsForValue } from './chart.plot';
import { dot, fills, lines } from './chart.traces';
import type { BarPlot, ChartPart, Drawing } from './chart.types';

// The room around the lines for the dot at their end, in px.
const PAD = 6;
const MAX_MARK = 24;

type SparkPlot = Pick<BarPlot, 'w' | 'h' | 'along' | 'band' | 'mark' | 'xs'>;

const valuesOf = ({ groups, traces }: Drawing): number[] => [
  ...groups.flatMap(({ pieces }) => pieces.map(({ to }) => to)),
  ...traces.flatMap(({ highs }) => numbersIn(highs)),
];

// The height of a value. The scale runs from the lowest to the highest value, and holds zero when a bar or an area is in it. Equal values are at mid height.
function heights(drawing: Drawing, tall: number, pad: number): (value: number) => number {
  const zero = standsForValue(drawing);
  const all = [...valuesOf(drawing), ...drawing.references.map(({ value }) => value), ...(zero ? [0] : [])];
  const fixed = fixedEnds({ min: drawing.min, max: drawing.max, zero });
  const [lo, hi] = [fixed.min ?? Math.min(...all), fixed.max ?? Math.max(...all)];
  if (hi <= lo) {
    return () => (zero ? tall - pad : tall / 2);
  }
  const scale = linearScale([lo, hi], [tall - pad, pad]);
  return (value) => scale(Math.min(hi, Math.max(lo, value)));
}

function plotOf(drawing: Drawing, w: number, height: number): SparkPlot {
  const { groups, slots, traces } = drawing;
  const bars = groups.some(({ pieces }) => pieces.length > 0);
  const band = bandScale(groups.length, [0, w]);
  const x = placeScale(placesOf(groups), PAD, w - PAD);
  return {
    w,
    h: height,
    along: heights(drawing, height, traces.length > 0 ? PAD : 1),
    band,
    mark: Math.max(1, Math.min(MAX_MARK, (band.band - slots * GAP) / slots)),
    xs: bars ? groups.map((_, i) => band.center(i)) : placesOf(groups).map(x),
  };
}

const level = ({ w, along }: SparkPlot, value: number, name: 'scale' | 'target' | 'baseline'): VNode => {
  const y = Math.round(along(value)) + 0.5;
  return <line class={`cf-chart__${name}`} x1="0" x2={w} y1={y} y2={y}></line>;
};

const bars = (drawing: Drawing, plot: SparkPlot): VNode[] =>
  drawing.groups.flatMap((group, i) =>
    group.pieces.map((piece) => {
      const box = boxOfPiece({ horizontal: false, slots: drawing.slots }, plot, i, piece);
      const muted = drawing.emphasizeLast && i < drawing.groups.length - 1;
      const shape = { down: piece.to < 0, radius: piece.last ? Math.min(4, plot.mark / 2) : 0 };
      return (
        <path
          class={`cf-chart__bar cf-chart--${markOf(muted ? 'muted' : piece.color)}`}
          d={barPath(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0, shape)}
        ></path>
      );
    }),
  );

const ends = ({ traces }: Drawing, { xs, along }: SparkPlot): VNode[] =>
  traces.flatMap(({ part, highs }) => {
    const last = highs.findLastIndex((value) => value !== null);
    const value = highs[last];
    return part.plan || typeof value !== 'number' ? [] : [dot(nth(xs, last), along(value), part.color)];
  });

/** Draws the small version, `w` by `height` px. A line needs two values, and a bar one. */
export function sparkDrawing(drawing: Drawing, w: number, height: number): VNode | null {
  const drawn = valuesOf(drawing).length;
  const barred = drawing.groups.some(({ pieces }) => pieces.length > 0);
  if (w <= 0 || height <= 0 || drawn < (barred ? 1 : 2)) {
    return null;
  }
  const plot = plotOf(drawing, w, height);
  const { min, max } = fixedEnds({ min: drawing.min, max: drawing.max, zero: barred });
  const below = barred && valuesOf(drawing).some((value) => value < 0);
  return (
    <Fragment>
      {[min, max].filter((end) => end !== undefined).map((end) => level(plot, end, 'scale'))}
      {fills(drawing.traces, plot)}
      {bars(drawing, plot)}
      {below ? level(plot, 0, 'baseline') : null}
      {drawing.references.map(({ value }) => level(plot, value, 'target'))}
      {lines(drawing.traces, plot)}
      {ends(drawing, plot)}
    </Fragment>
  );
}

// How the values of a series run: "from 1,210 to 1,980, low 1,050, high 2,140".
function trendOf(host: HTMLElement, drawing: Drawing, { key, plan }: ChartPart): string {
  const values = numbersIn(drawing.groups.map((group) => (key === '' ? group.value : group.values[key])));
  const say = (value: number): string => valueText({ fmt: drawing.fmt, signed: drawing.signed && !plan }, value);
  return values.length === 0
    ? textOf(host, 'noData')
    : textOf(host, 'trend', {
        first: say(nth(values, 0)),
        last: say(nth(values, -1)),
        low: say(Math.min(...values)),
        high: say(Math.max(...values)),
      });
}

/** The small version in words: its label, how the values of each series run, and what they are compared with. */
export function sparkName(host: HTMLElement, drawing: Drawing, { label, parts }: { label: string; parts: readonly ChartPart[] }): string {
  const named = (name: string, text: string): string => (name ? textOf(host, 'labelText', { label: name, text }) : text);
  const trends = parts.map((part) => named(part.label, trendOf(host, drawing, part)));
  return named(label, [trends.join('; '), ...drawing.references.map((one) => referenceText(drawing, one))].join('; '));
}
