## When to use

- Show the lowest and the highest value of each category, such as the salary range of each role.
- Compare how wide the ranges are and where they overlap, such as the response times of 6 services.
- Show a value that moves between 2 limits in each period, such as the coldest and the warmest temperature of each month.

## When not to use

- Each category has one value: use `horizontal-bar-chart`.
- The reader needs to see how many values fall in each part of the range: use `histogram`.
- The 2 values are a start and an end date: use `gantt-chart`.
- The 2 values are steps of a running total: use `waterfall-chart`.
- The 2 values are separate measures that each need a name: use `grouped-bar-chart`.

## Content rules

1. Name the chart for the values and the categories: "Salary range by role".
2. Write the summary as one sentence that states the widest range or the furthest end: "Developer has the widest salary range, from $82,000 to $148,000."
3. Say in `lowLabel` and `highLabel` what the 2 ends are, such as "Coldest night" and "Warmest day".
4. Give both ends of every range. A row without both reads "No data".
5. Put the rows in an order that the reader can follow: by the low value, by the high value, or by time.
6. Use 15 rows or fewer. For more rows, use a `table`.
7. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every range.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: the bars have one color. The place of a bar and the values at its ends carry the meaning.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1 and use text tokens.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container.
- 1.4.11 Non-text contrast: bars meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats values that the reading and the table also give.
- 2.1.1 Keyboard: every range is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing animates on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role `group` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: the bars draw in `CanvasText`.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `chart-axis`, `chart-tooltip`, `chart-data-table`: the parts it reuses.
- `horizontal-bar-chart`: one value for each category.
- `histogram`: how many values fall in each part of a range.
- `grouped-bar-chart`: 2 or more named values for each category.
