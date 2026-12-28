## When to use

- Show whether a sprint or a project with a fixed scope and a fixed end date is on pace, such as open stories in a 2-week sprint.
- Show the day that remaining work moved away from the ideal line, so a team can act on it.
- Compare the remaining work with the ideal line for every day from the start date to the end date.

## When not to use

- The scope grows during the period and the reader needs to see the growth: use `burn-up-chart`.
- The reader needs the items completed in each week: use `throughput-chart`.
- The reader needs a trend of any other value over dates: use `line-chart`.
- The chart would need a forecast of the finish date. The burn-down chart shows no forecast.
- The values have 2 scales in 1 chart. A burn-down chart has 1 value axis.

## Content rules

1. The title of the chart or the `label` states what is plotted and the period: "Open stories, sprint 14".
2. The `summary` is one sentence with a figure: "12 stories remain, 4 more than the ideal line."
3. Dates are written "Oct 5" on the axis and "October 5, 2026" in the tooltip and the table.
4. Name the unit of work in the title and in the `unit` property, such as "stories" or "points".
5. Text never takes a series color. The line and the end dot carry the identity.

## Accessibility

- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every value.
- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: the 2 lines differ by shape (solid and dashed), both are named in the legend, and both are listed by name in the tooltip and the table.
- 1.4.11 Non-text contrast: the remaining line and the ideal line have at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every date and both values can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the line that opens the data table is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each date reading.
- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.

## Related items

- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `burn-up-chart`: the same period with a scope line that can grow.
- `line-chart`: any other value over dates.
- `throughput-chart`: items completed in each week.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
