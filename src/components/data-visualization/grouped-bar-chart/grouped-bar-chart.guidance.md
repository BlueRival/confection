## When to use

- Compare 2 to 4 measures for each account, such as budget and actual spend.
- Compare the same category across periods, such as open findings by severity in Q1, Q2, and Q3.
- Show a series next to its target or its prior period, so the reader compares the 2 bars of each category.

## When not to use

- There is 1 series: use `bar-chart`.
- The reader needs the total of each category and its make-up: use `stacked-column-chart` or `stacked-bar-chart`.
- There are more than 4 series: use `data-table`, or one `bar-chart` for each series.
- The categories are dates and there are many of them: use `line-chart` or `column-chart`.
- The category names are long: use `horizontal-bar-chart`, which reads names in full at the left.

## Content rules

1. Name the chart for what it measures and for which period: "Budget and actual spend by account, October 2026".
2. Name each series with a noun: "Budget", "Actual". Keep series names under 16 characters.
3. Limit a group to 4 series.
4. Write category names in full, such as "Ridgeline Outfitters". A name longer than 24 characters wraps to 2 lines and is then cut with an ellipsis, and the full name stays in the data table.
5. Write the summary as one sentence that states the finding.
6. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every series is named in text in the legend.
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

- `bar-chart`: the same chart with 1 series.
- `stacked-column-chart`: the series stacked into a total.
- `horizontal-bar-chart`: the same comparison with long category names.
- `legend`: names the series.
- `chart-axis, chart-tooltip, chart-data-table`: the parts every chart shares.
