## When to use

- A categorical status for every pair of 2 lists, such as controls by project or features by environment.
- A reader who looks for gaps: the rows and columns that are not fully implemented.
- 4 to 15 rows and 3 to 10 columns.

## When not to use

- A number in each cell, where the size of the value matters: use `heatmap`.
- One status for each item with no second dimension: use `data-table` with `status-pill`.
- More than 15 rows or 10 columns: use `data-table`.
- A single status of a single item: use `status-pill`.

## Content rules

1. The `label` states what the grid compares and when: "Compliance controls by project, October 2026".
2. Status names are verbs or states in plain language: Implemented, Partly implemented, Not implemented, Not applicable. Do not use Pass and Fail for a state that has a gap.
3. The `summary` is one sentence that names the rows or columns with the most gaps.
4. Row and column names are the names people use.
5. A `note` states what is missing and, where it helps, what comes next: "No restore test has been recorded in 2026."

## Accessibility

- 1.1.1 Non-text content: the grid is `aria-hidden`. The `summary` states the finding, and the data table holds every status as text.
- 1.3.1 Info and relationships: the chart is a `figure`. The grid is a labelled group that is described by the summary.
- 1.4.1 Use of color: every status has its own shape and a name, as well as its color.
- 1.4.11 Non-text contrast: each symbol color has at least 3:1 contrast with the cell in both modes.
- 2.1.1 Keyboard: every cell can be read with the arrow keys.
- 2.4.7 Focus visible: the grid shows the focus ring.
- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall. Cells are read by hover and focus only.
- 4.1.3 Status messages: the live region announces each reading, such as "Online ordering, Audit logging enabled: Partly implemented. Data access logs are off for 2 storage buckets."
- ARIA pattern: None. The grid is a `group` with a name, and the live region announces readings.

## Related items

- `heatmap`: a grid with a number in each cell.
- `status-pill`: one status with text and a shape.
- `chart-empty-state`: the display when there is no data.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
- `chart-with-table-fallback`: the rules for the summary and the data table.
