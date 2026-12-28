## When to use

- One measure for every pair of 2 categories, such as service spend for each account in each month.
- 4 to 12 rows and 4 to 24 columns, where the pattern matters more than the exact value.
- Time on one axis, such as months, to show how a pattern changes.

## When not to use

- Status or compliance for each pair, with named states: use `matrix-grid`.
- A few values that must be compared exactly: use `bar-chart` or a table.
- More than 12 rows or 24 columns on a narrow screen: use `data-table`.
- A measure that runs away from a middle, such as a change above or below a target: use a diverging scale chart.

## Content rules

1. The `label` states the measure, the rows, the columns, and the period: "Service spend by account and month, 2026".
2. `value-label` names the measure in the scale: "Spend". The scale shows the lowest and highest value.
3. The `summary` is one sentence with a finding and a figure.
4. Row names are the names people use. Keep them short enough for 2 lines.
5. Column names for months are "Jan 2026" in the table and "Jan" when short.

## Accessibility

- 1.1.1 Non-text content: the grid is `aria-hidden`. The `summary` states the finding, and the data table holds every value.
- 1.3.1 Info and relationships: the chart is a `figure`. The grid is a labelled group that is described by the summary. The scale is an image with a text alternative that gives the lowest and highest value.
- 1.4.1 Use of color: the value is printed in each cell that can hold it, and every value is in the table.
- 1.4.3 Contrast (minimum): the value text has at least 4.5:1 contrast with every one of the 9 steps in both modes.
- 1.4.11 Non-text contrast: the lightest steps do not carry the data alone; the value and the scale do.
- 2.1.1 Keyboard: every cell can be read with the arrow keys.
- 2.4.7 Focus visible: the grid shows the focus ring.
- 2.5.8 Target size (minimum): the line that opens the data table is at least 24 px tall. Cells are read by hover and focus only.
- 4.1.3 Status messages: the live region announces each reading, such as "Harbor Supply Company, Jul 2026: $62,480".
- ARIA pattern: None. The grid is a `group` with a name, and the live region announces readings.

## Related items

- `matrix-grid`: a grid with a named status in each cell.
- `chart-empty-state`: the display when there is no data.
- `chart-axis`, `chart-tooltip`, `chart-data-table`: the parts it reuses.
- `chart-with-table-fallback`: the rules for the summary and the data table.
