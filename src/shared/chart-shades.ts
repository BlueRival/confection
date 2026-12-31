// The class of the color of a mark in a chart that shows its order by shades (chart-shades.css).
const [STRONGEST, PALEST] = [9, 5];

/** The step of the scale for the mark `i` of `count`: the first is the strongest, and the last the palest that still stands out from the surface. */
export const shadeOf = (i: number, count: number): number => Math.round(STRONGEST - ((STRONGEST - PALEST) * i) / Math.max(1, count - 1));

/** The class of the mark `i` of `count`, in shades, or in the one color that the page gave. */
export const shadeClass = (i: number, count: number, color: number | undefined): string =>
  color === undefined ? `cf-chart-shade--${shadeOf(i, count)}` : `cf-chart-shade--s${color}`;
