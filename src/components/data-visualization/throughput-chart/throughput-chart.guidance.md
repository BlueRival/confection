## When to use

- Show how many items a team completes each week, such as tickets closed or stories finished.
- Show whether the pace of a team is steady, rising, or falling, using the rolling average.
- Find a week that is far above or below the average.

## When not to use

- The reader needs the work remaining against an ideal line: use `burn-down-chart`.
- The reader needs the work completed against a scope that can grow: use `burn-up-chart`.
- The reader needs only the weekly counts with no average: use `column-chart`.
- The reader needs only a trend: use `line-chart`.
- The values have 2 scales in 1 chart, such as items and days. Show 2 charts. A throughput chart has 1 value axis.

## Content rules

1. The title of the chart or the `label` states what is counted and the period: "Tickets closed per week, Q3 2026".
2. The `summary` is one sentence with a figure: "The team closed 8.5 tickets a week on average over the last 4 weeks."
3. Give week labels as the ISO date of the Monday (2026-09-07) so that the chart writes them in full in the tooltip and the table.
4. Name the items in `item-label`, such as "Tickets closed". Use the same name in the title.
5. Text never takes a series color. The column key and the line key carry the identity.

## Accessibility

- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every value.
- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary. The data table has a caption, column headers, and a row header for each week.
- 1.4.1 Use of color: the columns and the line differ by shape, both are named in the legend, and both are written as text in the tooltip, the reading, and the table.
- 1.4.11 Non-text contrast: the columns and the line have at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every week and both values can be read with the arrow keys.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the line that opens the data table is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each week reading.
- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.

## Related items

- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `combo-chart`: any other mix of columns and lines on one scale.
- `column-chart`: the weekly counts with no average.
- `burn-down-chart`, `burn-up-chart`: progress toward a fixed end date.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
