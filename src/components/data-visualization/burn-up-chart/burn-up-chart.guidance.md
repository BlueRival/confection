## When to use

- Show progress on a project whose scope changes, such as a release that gains 6 stories in week 2.
- Show how much of the scope is done and how much scope was added, in 1 chart.
- Compare the completed work with the ideal line for every day from the start date to the end date.

## When not to use

- The scope is fixed and the reader needs the work remaining: use `burn-down-chart`.
- The reader needs the items completed in each week: use `throughput-chart`.
- The reader needs a trend of any other value over dates: use `line-chart`.
- The chart would need a forecast range for the finish date. The burn-up chart shows no forecast.
- The values have 2 scales in 1 chart. A burn-up chart has 1 value axis.

## Content rules

1. The title of the chart or the `label` states what is plotted and the period: "Release 3 stories, Oct 5 to Oct 30".
2. The `summary` is one sentence with a figure: "28 of 60 stories are done, and the scope grew by 6 in week 2."
3. Dates are written "Oct 5" on the axis and "October 5, 2026" in the tooltip and the table.
4. Name the unit of work in the title and in the `unit` property, such as "stories" or "points".
5. Text never takes a series color. The lines and the end dots carry the identity.

## Accessibility

- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every value.
- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: the ideal line differs from the data lines by shape (dashed), all 3 lines are named in the legend, and all 3 are listed by name in the tooltip and the table.
- 1.4.11 Non-text contrast: each line has at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every date and every value can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the line that opens the data table is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each date reading.
- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.

## Related items

- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `burn-down-chart`: the work remaining against an ideal line, for a fixed scope.
- `line-chart`: any other value over dates.
- `throughput-chart`: items completed in each week.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
