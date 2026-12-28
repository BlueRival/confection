// What each shape of the skeleton draws.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { shape } from '../../../shared/skeleton';
import type { SkeletonShape } from '../../../shared/setting-types';

// How a page sizes its shapes.
interface Sizing {
  readonly count: number;
  readonly width?: string | undefined;
  readonly height?: string | undefined;
}

// The heights of the columns of a chart, in percent.
const COLUMNS = [45, 70, 55, 90, 65, 100, 80];

const times = (count: number, draw: (index: number) => VNode): VNode[] => Array.from({ length: count }, (_, index) => draw(index));

// One shape in the size that the page asks for. A shape with a height of its own does not keep the proportions of a picture.
const sized = (variant: string, { width, height }: Partial<Sizing>): VNode => (
  <span
    class={`cf-skeleton-shape${variant ? ` cf-skeleton-shape--${variant}` : ''}`}
    style={{ ...(width ? { inlineSize: width } : {}), ...(height ? { blockSize: height, aspectRatio: 'auto' } : {}) }}
  ></span>
);

// The last of several lines is shorter, as at the end of a paragraph.
const textLines = ({ count, width }: Sizing): VNode => (
  <div class="cf-skeleton-shape__stack">{times(count, (index) => (count > 1 && index === count - 1 ? shape('medium') : sized('', { width })))}</div>
);

const card = (): VNode => (
  <div class="cf-skeleton__card cf-skeleton-shape__stack">
    {shape('title')}
    {shape()}
    {shape('medium')}
    {shape('panel')}
  </div>
);

const listItem = (): VNode => (
  <div class="cf-skeleton__row">
    {shape('circle')}
    <div class="cf-skeleton__cell cf-skeleton__lines">
      {shape()}
      {shape('short')}
    </div>
  </div>
);

const tableRow = (): VNode => (
  <div class="cf-skeleton__row">
    <div class="cf-skeleton__cell cf-skeleton__cell--wide">{shape('medium')}</div>
    <div class="cf-skeleton__cell cf-skeleton__cell--wide cf-skeleton__cell--optional">{shape()}</div>
    <div class="cf-skeleton__cell">{shape('short')}</div>
  </div>
);

const chart = ({ height }: Sizing): VNode => (
  <div class="cf-skeleton__chart" style={height ? { blockSize: height } : {}}>
    {COLUMNS.map((percent) => (
      <span class="cf-skeleton-shape cf-skeleton__column" style={{ blockSize: `${percent}%` }}></span>
    ))}
  </div>
);

const several =
  (draw: (sizing: Sizing) => VNode) =>
  (sizing: Sizing): VNode => <div class="cf-skeleton-shape__stack">{times(sizing.count, () => draw(sizing))}</div>;

// How many of a shape there are when the page does not say, and how they are drawn.
const LAYOUTS: Readonly<Record<SkeletonShape, { readonly count: number; readonly draw: (sizing: Sizing) => VNode }>> = {
  text: { count: 3, draw: textLines },
  title: { count: 1, draw: several((sizing) => sized('title', sizing)) },
  circle: { count: 1, draw: several(({ width, height }) => sized('circle', { width, height: height ?? width })) },
  box: { count: 1, draw: several((sizing) => sized('block', sizing)) },
  card: { count: 1, draw: ({ count }) => <div class="cf-skeleton__cards">{times(count, card)}</div> },
  list: { count: 4, draw: ({ count }) => <div>{times(count, listItem)}</div> },
  row: { count: 5, draw: ({ count }) => <div class="cf-skeleton__rows">{times(count, tableRow)}</div> },
  chart: { count: 1, draw: several(chart) },
};

/** The shapes, or lines of text for a shape that does not exist. */
export function layoutOf(name: SkeletonShape, sizing: Partial<Sizing>): VNode {
  const { count, draw } = LAYOUTS[name] ?? LAYOUTS.text;
  const wanted = sizing.count ?? count;
  return draw({ ...sizing, count: Number.isInteger(wanted) && wanted > 0 ? wanted : count });
}
