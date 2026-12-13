## When to use

- Every chart with a scale uses the axis parts: `bar-chart`, `horizontal-bar-chart`, `column-chart`, `stacked-bar-chart`, and `line-chart`.
- The same parts set the plot frame, the focus ring, the hover tint, and the summary line of every chart.

## When not to use

- A chart without a scale, such as `donut-chart` and `sparkline`, uses only the frame, the summary, and the tooltip.
- Do not use these parts outside a chart. A table of figures uses `data-table`.

## Content rules

1. State the unit once, in the chart title or the value label of the data table, and let ticks carry the number.
2. Write tick labels as the reader writes numbers: $20K, 1,200, 94.8%.
3. Write category names in sentence case, as the people of the account say them.
4. Write the summary as one sentence that states the main finding, and end it with a period.

## Accessibility

- 1.4.3 Contrast (minimum): tick labels, category labels, and the summary use `color.text.secondary` or `color.text.primary` and meet 4.5:1 against the surface in both modes.
- 1.4.11 Non-text contrast: the baseline meets 3:1 against the surface. Gridlines are decorative, because every value is also in text.
- 1.4.4 Resize text: labels keep the type size of the system and do not shrink with the chart.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 1.4.1 Use of color: the axis labels state the categories and values in text.
- ARIA pattern: no APG pattern. The drawing is hidden from assistive technology, and the plot is a named group.

## Related items

- `bar-chart`, `horizontal-bar-chart`, `column-chart`, `stacked-bar-chart`, `line-chart`: use the axis.
- `chart-tooltip`: the panel that shows a value.
- `chart-data-table`: the same values as a table.
