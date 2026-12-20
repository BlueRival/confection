// The circular axis of the radial charts: the categories go around a circle from the top, clockwise, and the values go outward from an inner circle.
import { Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { linearScale, niceTicks, tickFormat } from '../chart.helpers';
import type { FormatOptions } from '../chart.helpers';
import { AXIS_GLYPH, FONT, keepClear, labelBox, textWidth, wrapOrCut } from './chart-parts.labels';
import type { Anchor, Box, Point } from './chart-parts.labels';

/** The height of a chart around a circle, by size. */
export const CIRCLE_HEIGHTS: { readonly [size: string]: number | undefined; readonly md: number } = { sm: 280, md: 360, lg: 440 };
// A label may have this many characters before it is cut, and fewer where a narrow drawing has no room for them beside the smallest circle.
const LABEL_CHARS = 12;
const MIN_RADIUS = 40;
const HOLE = 0.3;
// The space between the outer ring and the labels.
const LABEL_SPACE = 8;
const TURN = 2 * Math.PI;

interface CircleInput {
  readonly w: number;
  readonly h: number;
  readonly labels: readonly string[];
  readonly values: readonly (number | null)[];
  readonly fmt: FormatOptions;
}
interface CircleLabel {
  readonly text: string;
  readonly x: number;
  readonly y: number;
  readonly anchor: Anchor;
  readonly shown: boolean;
}
export interface Circle {
  readonly cx: number;
  readonly cy: number;
  /** The radius of the inner circle, where the axis starts: at zero, or at the lowest ring when a value is below zero. */
  readonly hole: number;
  /** The radius of the outer ring. */
  readonly outer: number;
  readonly ticks: readonly number[];
  readonly labels: readonly CircleLabel[];
  /** The number of a ring. It has no unit, because the rings are close to each other and to the names. */
  readonly tickText: (value: number) => string;
  /** The unit of the values, written once in the upper left corner. */
  readonly unit: string;
  /** The place at a radius on the spoke of a category. Half a category is a place between two spokes. */
  readonly at: (category: number, radius: number) => Point;
  readonly radius: (value: number) => number;
}

/** Which of `count` categories lies nearest to the direction (dx, dy) from the center. */
export function nearestSpoke(dx: number, dy: number, count: number): number {
  const turn = (Math.atan2(dy, dx) + Math.PI / 2 + TURN) % TURN;
  return Math.round(turn / (TURN / count)) % count;
}

/** The category under the pointer: the one whose spoke is nearest, anywhere in the drawing. */
export function spokeUnder(host: HTMLElement, event: PointerEvent, { cx, cy, labels }: Circle): number {
  const box = host.shadowRoot?.querySelector('.cf-chart-axis__svg')?.getBoundingClientRect();
  return box ? nearestSpoke(event.clientX - box.left - cx, event.clientY - box.top - cy, labels.length) : -1;
}

const directionOf = (category: number, count: number): Point => {
  const angle = (TURN * category) / count - Math.PI / 2;
  return [Math.cos(angle), Math.sin(angle)];
};

const anchorOf = (cos: number): Anchor => (cos > 0.2 ? 'start' : cos < -0.2 ? 'end' : 'middle');

// The largest outer ring that keeps every label inside the drawing.
function outerRadius(w: number, height: number, texts: readonly string[]): number {
  const rooms = texts.map((text, i) => {
    const [cos, sin] = directionOf(i, texts.length);
    const side = anchorOf(cos) === 'middle' ? Infinity : (w / 2 - textWidth(text, FONT, AXIS_GLYPH)) / Math.abs(cos);
    return Math.min(side, (height / 2 - FONT) / Math.max(Math.abs(sin), 0.01)) - LABEL_SPACE - FONT / 2;
  });
  return Math.max(MIN_RADIUS, Math.min(w / 2, height / 2, ...rooms));
}

const boxOf = ({ text, x, y, anchor }: Omit<CircleLabel, 'shown'>): Box => labelBox({ x, y, text, anchor, glyph: AXIS_GLYPH });

// Labels that are too many are thinned evenly around the whole circle, so the steps between them are all the same.
function thinned(labels: readonly Omit<CircleLabel, 'shown'>[]): CircleLabel[] {
  const fits = (every: number): boolean =>
    labels.length % every === 0 && keepClear(labels.filter((_, i) => i % every === 0).map(boxOf)).every(Boolean);
  const every = labels.map((_, i) => i + 1).find(fits) ?? 1;
  return labels.map((label, i) => ({ ...label, shown: i % every === 0 }));
}

const labelChars = (w: number): number =>
  Math.max(4, Math.min(LABEL_CHARS, Math.floor((w / 2 - MIN_RADIUS - LABEL_SPACE - FONT / 2) / (FONT * AXIS_GLYPH))));

/** Measures the circle: the largest one that leaves room for the labels around it. */
export function circleOf({ w, h: height, labels, values, fmt }: CircleInput): Circle {
  const texts = labels.map((label) => wrapOrCut(label, labelChars(w), 1)[0] ?? '');
  const [cx, cy] = [w / 2, height / 2];
  const outer = outerRadius(w, height, texts);
  const numbers = values.map((value) => value ?? 0);
  const ticks = niceTicks(Math.min(0, ...numbers), Math.max(0, ...numbers), 3);
  const radius = linearScale([Math.min(...ticks), Math.max(...ticks)], [outer * HOLE, outer]);
  const at = (category: number, distance: number): Point => {
    const [cos, sin] = directionOf(category, texts.length);
    return [cx + distance * cos, cy + distance * sin];
  };
  const placed = texts.map((text, i) => {
    const [x, middle] = at(i, outer + LABEL_SPACE + FONT / 2);
    return { text, x, y: middle + FONT * 0.32, anchor: anchorOf(directionOf(i, texts.length)[0]) };
  });
  return {
    cx,
    cy,
    hole: outer * HOLE,
    outer,
    ticks,
    labels: thinned(placed),
    tickText: tickFormat([...ticks], { ...fmt, unit: '' }),
    unit: fmt.unit ?? '',
    at,
    radius,
  };
}

/** The rings of the values, behind the marks. */
export const circleRings = ({ cx, cy, ticks, radius }: Circle): VNode => (
  <Fragment>
    {ticks.map((tick) => (
      <circle class={`cf-chart-circle__ring ${tick === 0 ? 'cf-chart-circle__ring--zero' : ''}`} cx={cx} cy={cy} r={radius(tick)}></circle>
    ))}
  </Fragment>
);

/** The numbers of the rings, halfway between the last category and the first, and the names of the categories around the circle. */
export function circleTexts({ ticks, labels, tickText, unit, at, radius }: Circle, active: number): VNode {
  const numbers = [...ticks].toReversed().map((tick) => {
    const [x, y] = at(-0.5, radius(tick));
    return { text: tickText(tick), x, y: y + FONT * 0.32, anchor: 'middle' as const };
  });
  // The names of the categories come first: a number that would touch one, or a number farther out, is left out.
  const names = labels.filter(({ shown }) => shown);
  const corner = { text: unit, x: 0, y: FONT, anchor: 'start' as const };
  const [unitClear, ...clear] = keepClear([...names, corner, ...numbers].map(boxOf)).slice(names.length);
  return (
    <Fragment>
      {unit && unitClear ? (
        <text class="cf-chart-circle__unit" x={corner.x} y={corner.y} pointer-events="none">
          {unit}
        </text>
      ) : null}
      {numbers
        .filter((_, k) => clear[k])
        .map(({ text, x, y, anchor }) => (
          <text class="cf-chart-circle__number" data-under-tooltip x={x} y={y} text-anchor={anchor} pointer-events="none">
            {text}
          </text>
        ))}
      {labels.map(({ text, x, y, anchor, shown }, i) =>
        shown ? (
          <text
            class={`cf-chart-axis__category ${i === active ? 'cf-chart-axis__category--active' : ''}`}
            x={x}
            y={y}
            text-anchor={anchor}
            pointer-events="none"
          >
            {text}
          </text>
        ) : null,
      )}
    </Fragment>
  );
}
