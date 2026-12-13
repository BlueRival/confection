## When to use

- Show the change from last year for each account, such as the change in service spend, with some accounts up and some down.
- Show the difference from a target or a prior period for each category, where both directions occur.
- Rank categories by change, so that the largest increase and the largest decrease are easy to find.

## When not to use

- The values are all positive: use `bar-chart` or `horizontal-bar-chart`.
- The values are a change over time: use `column-chart` or `line-chart`.
- The values are parts of a whole: use `stacked-bar-chart` or `treemap`.
- The changes add up from a start value to an end value: use `waterfall-chart`.
- There are more than about 30 categories: group the smaller categories or split the chart by group.

## Content rules

1. Name the chart for what changed, the basis of comparison, and the period: "Change in service spend from last year, by account".
2. Write the summary as one sentence that states the largest increase and the largest decrease: "Ridgeline Outfitters rose 12.4%, and Juniper Freight fell 8.1%."
3. Use the names people use for categories, such as "Ridgeline Outfitters". Labels are cut after 2 lines.
4. Use the same number format in the value labels, the tooltip, and the table.
5. Use sentence case and no final period on titles. The summary ends in a period.
6. Do not describe a direction as good or bad with color. Say it in the summary.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every value.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: bars to the right or to the left of the zero line show direction. The legend names both colors, each value carries a sign, and the reading and the table name the direction.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1 and use text tokens.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container.
- 1.4.11 Non-text contrast: bars meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats values that the reading and the table also give.
- 2.1.1 Keyboard: every bar is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing animates on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role `group` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: increases draw in `Highlight` and decreases in `CanvasText`, and the zero line and the sign keep the direction readable.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
- `bar-chart`: positive values by category.
- `horizontal-bar-chart`: positive values by category with long names.
- `column-chart`: a value for each period.
- `line-chart`: a trend over time.
- `waterfall-chart`: changes that add up to an end value.
- `stacked-bar-chart`: parts of a whole.
- `treemap`: parts of a whole with many parts.
