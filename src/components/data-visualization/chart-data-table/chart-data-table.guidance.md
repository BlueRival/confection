## When to use

- Every chart carries one. It gives the same values as the chart to people who cannot see the marks, who use a keyboard or a screen reader, who want the exact figures, or who want to copy them.
- The consumer may hide it only when the page already shows the same values in a table beside the chart.

## When not to use

- A page whose main content is a table of figures: use `data-table`.
- The values are already in a table beside the chart, on the same page: hide the chart's table.

## Content rules

1. The toggle always reads "Show the data as a table". It does not change when the table is open.
2. Name the first column for the categories: "Account", "Severity", "Date". Name the value column for the measure and its period: "Spend, October 2026".
3. Write numbers as the chart does. Do not abbreviate values in the table.
4. Use sentence case for headers and no final period.

## Accessibility

- 1.1.1 Non-text content: the table is the text alternative of the chart, with the same values.
- 1.3.1 Info and relationships: the table has a caption, `th` column headers with `scope="col"`, and a `th` row header for each category with `scope="row"`.
- 1.4.3 Contrast (minimum): the toggle link meets 4.5:1 against the surface.
- 1.4.10 Reflow: the table scrolls inside its wrapper at 320 px wide.
- 2.1.1 Keyboard: the table opens with Enter or Space.
- 2.4.7 Focus visible: the toggle shows the focus ring.
- 2.5.8 Target size (minimum): the toggle is at least 24 px tall.
- 4.1.2 Name, role, value: the native `details` element exposes the open and closed state.
- ARIA pattern: no ARIA is added. The native `details` element and table carry the roles.

## Related items

- `data-table`: a table that is the content of the page.
- `table`: the element that draws the grid.
- `bar-chart`, `horizontal-bar-chart`, `column-chart`, `stacked-bar-chart`, `donut-chart`, `line-chart`: carry it.
- `chart-with-table-fallback`: the component that pairs a chart with its table.
