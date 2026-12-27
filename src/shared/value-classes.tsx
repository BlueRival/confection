// The classes of a map that is colored by value: from the values to classes with clean edges, and the legend.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { niceTicks, tickFormat } from './chart.helpers';
import type { FormatOptions } from './chart.helpers';
import { nth } from './chart-parts/chart-parts.labels';
import { textOf } from './language/language';

/** The classes, from the lowest value to the highest, each with its step of the color ramp. */
export type ValueClasses = readonly { from: number; to: number; step: number }[];

// Steps of the sequential ramp for 1 to 6 classes, spread evenly from light to dark. More than 6 colors are hard to tell apart.
const STEPS: readonly (readonly number[])[] = [[5], [3, 7], [2, 5, 8], [2, 4, 6, 8], [1, 3, 5, 7, 9], [1, 3, 4, 6, 7, 9]];

export function classesOf(values: readonly number[]): ValueClasses {
  if (values.length === 0) {
    return [];
  }
  const edgesFor = (count: number): number[] => niceTicks(Math.min(0, ...values), Math.max(...values), count);
  const edges = [6, 5, 4, 3].map(edgesFor).find(({ length }) => length <= STEPS.length + 1) ?? edgesFor(2);
  return (STEPS.at(edges.length - 2) ?? []).map((step, k) => ({ from: nth(edges, k), to: nth(edges, k + 1), step }));
}

/** The step of the color ramp for a value, or null without one. The lowest class takes every value under the others. */
export function stepOf(value: number | null | undefined, classes: ValueClasses): number | null {
  return typeof value === 'number' ? (classes.findLast(({ from }, k) => k === 0 || value >= from)?.step ?? null) : null;
}

const entry = (key: string, text: string): VNode => (
  <li class="cf-legend__item">
    <span class={`cf-legend__swatch cf-choropleth-map__key--${key}`} aria-hidden="true"></span>
    <span class="cf-legend__label">{text}</span>
  </li>
);

/** The classes with their ranges, and the entry for places without a value when there are any. */
export function classLegend(host: HTMLElement, classes: ValueClasses, format: FormatOptions, hasGaps: boolean): VNode | null {
  if (classes.length === 0) {
    return null;
  }
  const edge = tickFormat([...classes.map(({ from }) => from), ...classes.slice(-1).map(({ to }) => to)], format);
  return (
    <ul class="cf-legend" part="legend" role="list" aria-label={textOf(host, 'valueClasses')}>
      {classes.map(({ from, to, step }) => entry(`b${step}`, textOf(host, 'fromTo', { from: edge(from), to: edge(to) })))}
      {hasGaps ? entry('empty', textOf(host, 'noData')) : null}
    </ul>
  );
}
