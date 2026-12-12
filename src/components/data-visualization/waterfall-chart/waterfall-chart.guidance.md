## When to use

- Explain the gap between a budget and an actual amount, such as budget of $2.4M, then each overrun and saving by account, then actual spend.
- Explain a change in a total between 2 dates, such as open findings at the start of the month, findings opened, findings closed, and open findings at the end.
- Show the steps in a running total in a fixed order, with 10 steps or fewer.

## When not to use

- The values have no running order: use `bar-chart` or `horizontal-bar-chart`.
- A value changes over time and the reader needs the trend: use `line-chart` or `column-chart`.
- The values are parts of a whole: use `stacked-bar-chart` or `treemap`.
- The changes are compared across categories and do not add up to an end value: use `diverging-bar-chart`.
- There are more than about 10 steps: group the smaller steps as "Other", or split the chart in 2.

## Content rules

1. Name the chart for the start, the end, and the period: "Budget to actual spend, fiscal year 2026".
2. Write the summary as one sentence that states the largest step: "Overruns in Ridgeline Outfitters added $310K, and savings in Juniper Freight removed $120K."
3. Name each step with a short noun phrase of 2 words or fewer where possible, such as "Ridgeline Outfitters". Labels are cut after 2 lines.
4. Use the same number format in the value labels, the tooltip, and the table.
5. Use sentence case and no final period on titles. The summary ends in a period.
6. Do not describe a change as good or bad with color. Say it in the summary.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every step.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each step.
- 1.4.1 Use of color: every bar kind is named in the legend. Each change carries a sign (+ or -) in its label, the tooltip, and the table, and each total is labelled "total" in the reading and "Total" in the table.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1 and use text tokens.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container.
- 1.4.11 Non-text contrast: bars meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats values that the reading and the table also give.
- 2.1.1 Keyboard: every step is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing animates on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role `group` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: totals draw in `CanvasText` and increases in `Highlight`, and the sign and the legend keep the difference readable.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
- `bar-chart`: values with no running order.
- `line-chart`: a trend over time.
- `stacked-bar-chart`: parts of a whole.
- `treemap`: parts of a whole with many parts.
- `diverging-bar-chart`: changes compared across categories.
