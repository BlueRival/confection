## When to use

- Two measures of the same items, such as open findings and monthly spend for each service project.
- A search for outliers, such as a project that has far more findings than its spend predicts.
- 10 to 200 items. Fewer than 10 items read better as a bar chart.

## When not to use

- Values for categories with one measure: use `bar-chart` or `horizontal-bar-chart`.
- Values over time: use `line-chart`.
- A third measure that sets the size of each item: use `bubble-chart`.
- More than 3 groups that need to be told apart: filter to 3 groups, or show one scatter plot for each group.

## Content rules

1. The `label` states what is plotted and the period: "Open findings and monthly spend by project, October 2026".
2. Axis titles name the measure and carry the unit through the format: "Monthly spend" with dollar tick labels.
3. The `summary` is one sentence with a finding: "Projects with more than $5,000 of spend have 10 or more open findings."
4. Item names are the names people use. Do not shorten them in the tooltip and spell them differently in the table.
5. Text never takes a series color. The marker carries the identity.

## Accessibility

- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every value.
- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: each group has its own marker shape as well as its color, and the group name is in the legend, the tooltip, and the table.
- 1.4.11 Non-text contrast: each series color has at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every mark can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): each mark has a target of at least 24 px; the line that opens the data table is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each reading.
- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.

## Related items

- `bubble-chart`: the same plot with a third value that sets the mark size.
- `reference-line`, `chart-annotation`: the parts it reuses.
- `interactive-legend`: the legend that switches groups.
- `chart-empty-state`: the display when there is no data.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
- `chart-with-table-fallback`: the rules for the summary and the data table.
