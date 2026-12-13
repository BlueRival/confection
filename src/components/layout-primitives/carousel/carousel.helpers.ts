// Which items of a carousel are in view, and where the buttons go. Every item has the same width, so the place of an item is its index times one step.

/** The measures of a carousel, in pixels. `step` is the width of one item and the gap after it. `view` is the width that shows. */
export interface Measures {
  readonly view: number;
  readonly item: number;
  readonly step: number;
  readonly count: number;
}

/** The items that show whole, counted from 1. */
export interface Range {
  readonly first: number;
  readonly last: number;
}

// Widths are fractions of a pixel, and a browser rounds the place it scrolls to.
const ROUNDING = 2;

/** The items that show whole when the row is scrolled this far from its start. */
export function rangeAt(far: number, { view, item, step, count }: Measures): Range {
  const first = Math.min(Math.ceil((far - ROUNDING) / step), count - 1);
  const last = Math.floor((far + view - item + ROUNDING) / step);
  return { first: Math.max(first, 0) + 1, last: Math.min(Math.max(last, first, 0), count - 1) + 1 };
}

/** How far from its start the row is scrolled after a move: to the first item that does not show yet, or back by as many items as fit. */
export function moveFrom(far: number, direction: 'next' | 'previous', measures: Measures): number {
  const { view, item, step, count } = measures;
  const { first, last } = rangeAt(far, measures);
  const fit = Math.max(Math.floor((view - item + ROUNDING) / step) + 1, 1);
  const wanted = direction === 'next' ? last * step : (first - 1 - fit) * step;
  return Math.max(Math.min(wanted, (count - 1) * step + item - view), 0);
}
