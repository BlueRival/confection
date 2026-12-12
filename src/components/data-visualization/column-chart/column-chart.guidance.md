## When to use

- Show a value for each day of a month, such as daily service spend for October 2026.
- Show a count for each week or month, such as findings closed per week.
- Find the highest day, the pattern of weekends, or a spike. The highest column carries its value.

## When not to use

- The categories are accounts or other names with no order: use `bar-chart` or `horizontal-bar-chart`.
- The reader needs the trend and not each period: use `line-chart`.
- Each column splits into parts: use `stacked-column-chart`.
- There are fewer than 5 periods: use `bar-chart`.
- The chart sits in a table row or a card header with no axis: use `sparkline`.

## Content rules

1. Name the chart for what it measures and for which period: "Daily service spend, October 2026".
2. Write the summary as one sentence that states the finding, such as the highest day and its cause.
3. Give dates as ISO dates (2026-10-01) so that the chart can write them in full in the tooltip and table. Give text labels only for periods that are not days, such as "Week of Oct 5".
4. Keep text labels under 12 characters so that the axis shows them often.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every series is named in text.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role `group` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- `bar-chart`: values by named category.
- `line-chart`: the trend over time.
- `sparkline`: a trend with no axis, in a small space.
- `chart-axis`, `chart-tooltip`, `chart-data-table`: the parts every chart shares.
