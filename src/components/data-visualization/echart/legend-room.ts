// The room the legend of an echart takes at the top of its box, so the plot starts below the whole legend, also when its items wrap onto a second row.
// The library lays the items of a legend out left to right, starts a new row when the next item does not fit, and puts the item gap between items and between rows.

// The gap between the mark of a legend item and its text, and the padding of the legend box, in px, as the library draws them.
const MARK_TEXT_GAP = 5;
const LEGEND_PADDING = 5;

/**
 * How many rows the items of a legend fill: `widths` are the widths of the items (mark, gap, and text), `width` is the width of the box, and `gap` is the item gap.
 */
export function legendRows(widths: readonly number[], width: number, gap: number): number {
  const room = width - 2 * LEGEND_PADDING;
  let rows = widths.length ? 1 : 0;
  let used = 0;
  widths.forEach((item) => {
    if (used > 0 && used + item > room) {
      rows += 1;
      used = 0;
    }
    used += item + gap;
  });
  return rows;
}

export interface LegendHeightOptions {
  names: readonly string[];
  width: number;
  measure: (text: string) => number;
  markWidth: number;
  gap: number;
  lineHeight: number;
}

/**
 * The height of a legend of the items `names` in a box `width` px wide: its padding, its rows, and the gap between rows. `measure(text)` is the width of a text in the
 * legend type, `markWidth` the width of the mark of an item, `gap` the item gap, and `lineHeight` the height of a row. 0 when there are no items.
 */
export function legendHeight({ names, width, measure, markWidth, gap, lineHeight }: LegendHeightOptions): number {
  const rows = legendRows(
    names.map((name) => markWidth + MARK_TEXT_GAP + measure(name)),
    width,
    gap,
  );
  return rows ? 2 * LEGEND_PADDING + rows * lineHeight + (rows - 1) * gap : 0;
}

const nameOf = <Item>(item: Item) =>
  typeof item === 'string' ? item : typeof item === 'object' && item !== null && 'name' in item ? item.name : undefined;

/**
 * The names of the items of the legend of an option: the names the legend lists (a name or an object with a name), or the names of the series when it lists none.
 */
export function legendNames<Legend, Series>(legend: Legend, series: readonly Series[]): string[] {
  const listed = typeof legend === 'object' && legend !== null && 'data' in legend ? legend.data : undefined;
  const names = (Array.isArray(listed) ? listed : series.map((s) => nameOf(s))).map(nameOf);
  return names.filter((name): name is string => typeof name === 'string' && name !== '');
}
