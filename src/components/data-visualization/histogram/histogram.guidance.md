## When to use

- Show the spread of response times, so the reader sees the typical value and the slow tail.
- Show how long findings take to close, or how much of its budget each project has used.
- Show the shape of a distribution before choosing one number to summarize it.

## When not to use

- The categories are names and not ranges of a number: use `bar-chart`.
- The values are already counts per date: use `column-chart`.
- There are fewer than about 20 values: use `data-table`, or `horizontal-bar-chart` of the values.
- The reader compares 2 groups: use `grouped-bar-chart` with the same bins.

## Content rules

1. Name the chart for what it measures and for which period: "Storefront lookup response time, October 2026".
2. Name the measured value with its unit, such as "Response time (ms)", in the range column of the table.
3. Name the count with a plural noun: "Requests", "Findings".
4. Write the summary as one sentence that states the finding, such as where most values fall and how long the tail is.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the counts are written as text (tooltip, reading, and table), and the chart uses one series color.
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

- `bar-chart`: a count for each named category.
- `column-chart`: a value for each date.
- `grouped-bar-chart`: the counts of 2 groups in the same bins.
- `chart-axis, chart-tooltip, chart-data-table`: the parts every chart shares.
