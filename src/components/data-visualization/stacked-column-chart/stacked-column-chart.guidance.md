## When to use

- Show how daily or monthly spend splits across services, such as compute, storage, networking, and BigQuery.
- Show how the open findings of each month split by severity.
- Show a total over time and the make-up of each total, with up to 5 parts.

## When not to use

- The reader compares the parts with each other and not the totals: use `grouped-bar-chart`, or `line-chart` for a trend of each part.
- The reader needs the shape of the trend more than each total: use `stacked-area-chart` for a continuous measure.
- The categories are not dates or periods, or the names are long: use `stacked-bar-chart`.
- There is 1 part: use `column-chart`.
- There are more than 6 parts in a column: group the smallest as "Other", or use `data-table`.

## Content rules

1. Name the chart for what it measures and for which period: "Daily service spend by service, October 2026".
2. Name each part with a noun: "Compute", "Storage". Keep part names under 16 characters.
3. Limit a column to 5 parts. Group the smallest into "Other" and put "Other" last.
4. Write the summary as one sentence that states the finding.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every part is named in text in the legend.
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

- `stacked-bar-chart`: the same parts as horizontal bars, for categories with names.
- `column-chart`: the same columns with 1 series.
- `stacked-area-chart`: the same parts as continuous bands.
- `grouped-bar-chart`: the parts side by side.
- `legend`: names the parts.
- `chart-axis, chart-tooltip, chart-data-table`: the parts every chart shares.
