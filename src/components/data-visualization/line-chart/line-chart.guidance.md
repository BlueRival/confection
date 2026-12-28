## When to use

- 1 to 5 series that change over dates: daily spend, open findings, request volume, or uptime.
- A comparison of the shape of 2 to 5 series over the same dates, such as daily spend of 3 accounts.
- A series that is compared with one fixed limit, such as a daily budget (use `reference`).

## When not to use

- Values for categories with no order in time: use `bar-chart`, `column-chart`, or `horizontal-bar-chart`.
- A trend inside a sentence or a tile with no axes: use `sparkline`.
- Parts of a whole: use `stacked-bar-chart` or `donut-chart`.
- More than 5 series: group the smaller series as "Other", or show 1 chart for each group.
- 2 value scales in 1 chart. A line chart has 1 value axis.

## Content rules

1. The title of the chart or the `label` states what is plotted and the period: "Daily spend, October 2026".
2. The `summary` is one sentence with a figure: "Harbor Supply Company spend grew fastest, from about $1,620 to $1,900 a day."
3. Series names are the names people use: "Ridgeline Outfitters". Do not shorten them in the legend and spell them differently in the table.
4. Dates are written "Oct 1" on the axis and "October 1, 2026" in the tooltip and the table.
5. Currency shows whole dollars. Use the same number format in the end labels, the tooltip, and the table.
6. Text never takes a series color. The line key and the end dot carry the identity.

## Accessibility

- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every value.
- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: every line is named in the legend, ends in a labelled dot, and is listed by name in the tooltip and the table.
- 1.4.11 Non-text contrast: each series color has at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every date and every series value can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the line that opens the data table is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each date reading.
- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.

## Related items

- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `chart-with-table-fallback`: the rules for the summary and the data table.
- `sparkline`: a line with no axes.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
- `bar-chart`: categories instead of dates.
