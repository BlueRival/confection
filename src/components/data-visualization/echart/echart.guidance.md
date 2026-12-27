## When to use

- A series with thousands of points that the reader zooms and pans, such as a year of hourly request counts.
- A flow from one set of things to another, drawn as a Sankey chart, such as spend flowing from accounts to services.
- A calendar heatmap that shows one value for each day of a year, such as deployments per day.
- A graph or network layout of things and their links, such as services and their dependencies.
- A map, when the map support of this component is added.

## When not to use

- A trend of up to 5 series over dates with few points: use `line-chart`, `area-chart`, or `stacked-area-chart`.
- Values for categories: use `bar-chart`, `column-chart`, `horizontal-bar-chart`, or `grouped-bar-chart`.
- Parts of a whole: use `donut-chart`, `pie-chart`, `stacked-bar-chart`, or `treemap`.
- Values by weekday and hour or by two categories: use `heatmap`.
- A relationship between two measures: use `scatter-plot` or `bubble-chart`.
- Regions shaded by value: use `region-map`, or `choropleth-map` for the US states as equal tiles.

## Content rules

1. The `heading` states what is plotted and the period: "Hourly requests by service, 2026".
2. The `description` is one sentence with a figure.
3. Series and node names are the names people use. Do not shorten them in the chart and spell them differently in the table.
4. Text never takes a series color.
5. Currency shows whole dollars. Use the same number format in the tooltip and the table.

## Accessibility

- 1.1.1 Non-text content: the chart has `role="img"` and a name made from the heading and description. The data table holds every value.
- 1.4.1 Use of color: decal patterns separate filled series, and the legend and tooltip name each series.
- 1.4.11 Non-text contrast: each series color has at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: the data table disclosure is reachable and operable by keyboard.
- 2.4.7 Focus visible: the disclosure shows the focus ring.
- 2.5.8 Target size (minimum): the disclosure is at least 24 px tall.
- ARIA pattern: None. The chart is an image with a text name, and the table carries the data.

## Related items

- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `chart-data-table`: the data table markup it reuses.
- `line-chart`, `bar-chart`, `heatmap`, `treemap`: the charts to use for the cases they cover.
