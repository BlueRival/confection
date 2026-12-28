## When to use

- Three measures of the same items, such as monthly spend, compliance score, and number of users for each workload.
- 5 to 40 items. More items overlap too much to read.
- A third measure that is a count or an amount that cannot be negative.

## When not to use

- Two measures: use `scatter-plot`.
- A third measure that can be zero or negative, or that readers must compare exactly: use a table or a `bar-chart`. People judge area less precisely than length.
- Values over time: use `line-chart`.
- More than 3 groups that need to be told apart: filter to 3 groups, or show one bubble chart for each group.

## Content rules

1. The `label` states what is plotted and the period: "Workload spend, compliance score, and users, October 2026".
2. `size-label` names what the area shows: "Users". The size key reads "Area shows users".
3. The `summary` is one sentence with a finding that uses all 3 measures where it can.
4. Item names are the names people use, the same in the tooltip and the table.
5. Text never takes a series color.

## Accessibility

- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every value, including the size.
- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary. The size key is an image with a text alternative that states what the area shows and the largest value.
- 1.4.1 Use of color: the group name is in the legend, the tooltip, and the table. Position and size carry the values.
- 1.4.11 Non-text contrast: each outline color has at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every bubble can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): each bubble has a target of at least 24 px; the line that opens the data table is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each reading.
- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.

## Related items

- `scatter-plot`: the same plot with 2 measures and a marker shape for each group.
- `reference-line`, `chart-annotation`: the parts it reuses.
- `interactive-legend`: the legend that switches groups.
- `chart-empty-state`: the display when there is no data.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
