## When to use

- Show how one whole splits, such as the share of open findings held by each account.
- Show the total and its split together. The total sits at the center.
- Show up to 6 parts that differ clearly in size, plus an "Other" group.

## When not to use

- The reader must rank the parts or tell close values apart: use `horizontal-bar-chart`, where bars share one baseline.
- There are more than 7 parts to show: use `horizontal-bar-chart` or `data-table`.
- The split changes over time or across several wholes: use `stacked-bar-chart`.
- One share of a limit is the story, such as budget used: use `meter-and-progress-chart`.
- One number is the story: use `metric-card`.

## Content rules

1. Name the chart for what it divides: "Share of open findings by account".
2. Write the center label as what the total counts: "Open findings", not "Total" when a better name exists.
3. Write the summary as one sentence that states the finding: "Harbor Supply Company and Northgate Clinic hold 51% of the 437 open findings."
4. Name each part with a noun. Use full account names in the legend, which wraps.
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
- 1.4.1 Use of color: each segment's name, value, and share are in the legend as text, in the same order as the ring.

## Related items

- `horizontal-bar-chart`: rank parts and compare close values.
- `stacked-bar-chart`: the split across several wholes.
- `legend`: lists the parts.
- `meter-and-progress-chart`: one share of a limit.
- `chart-axis`, `chart-tooltip`, `chart-data-table`: the tooltip and the data table are shared. The ring has no axis.
