## When to use

- Compare a value for each period with a limit or a target in the same unit, such as monthly spend as bars and the budget as a line.
- Show a count for each period with its average, such as findings closed per month and the 3-month average.
- Show 1 or 2 bar series with 1 to 3 line series for the same periods and the same unit.

## When not to use

- The values have different units, such as dollars and a count. A combo chart has 1 value axis, so show 2 charts.
- The reader needs only a trend: use `line-chart`.
- The reader needs only bars: use `column-chart`.
- Each bar splits into parts of a whole: use `stacked-column-chart`.
- The chart shows weekly counts with a rolling average: use `throughput-chart`.

## Content rules

1. The title of the chart or the `label` states what is plotted and the period: "Monthly spend and budget, 2026".
2. The `summary` is one sentence with a figure: "Spend passed the budget in July, by $320."
3. Series names are the names people use, such as "Spend" and "Budget". Spell them the same way in the legend, the tooltip, and the table.
4. Currency shows whole dollars. Use the same number format in the labels, the tooltip, and the table.
5. Text never takes a series color. The key and the end dot carry the identity.

## Accessibility

- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every value.
- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary. The data table has a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: bars and lines differ by shape, every series is named in the legend, and every value is written as text in the tooltip, the reading, and the table.
- 1.4.11 Non-text contrast: each series color has at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every category and every series value can be read with the arrow keys.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the line that opens the data table is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each reading.
- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.

## Related items

- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `line-chart`: lines only.
- `column-chart`: bars only.
- `stacked-column-chart`: parts of a whole.
- `throughput-chart`: weekly counts with a rolling average.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
