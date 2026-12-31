// The class of the color of a mark in a chart that shows its order by shades (chart-shades.css).
const [STRONGEST, PALEST] = [9, 5];

/** The step of the scale for the mark `i` of `count`: the first is the strongest, and the last the palest that still stands out from the surface. */
const shadeOf = (i: number, count: number): number => Math.round(STRONGEST - ((STRONGEST - PALEST) * i) / Math.max(1, count - 1));

const nameOf = (i: number, count: number, color: number | undefined): string => (color === undefined ? String(shadeOf(i, count)) : `s${color}`);

/** The class of the mark `i` of `count`, in shades, or in the one color that the page gave. */
export const shadeClass = (i: number, count: number, color: number | undefined): string => `cf-chart-shade--${nameOf(i, count, color)}`;
/** The class of a text on that mark. */
export const inkClass = (i: number, count: number, color: number | undefined): string => `cf-chart-shade-ink--${nameOf(i, count, color)}`;
