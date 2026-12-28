## When to use

- Show how a total divides into many parts and into groups of parts, such as service spend by account and service.
- Find the largest parts of a whole, where 20 or more parts would crowd a `stacked-bar-chart` or a `donut-chart`.
- Show parts of a whole with 1 level and no groups, such as spend by project.

## When not to use

- Comparing exact values: use `bar-chart` or `horizontal-bar-chart`. Area is harder to compare than length.
- Change over time: use `line-chart` or `stacked-area-chart`.
- More than 2 levels of nesting. The treemap supports groups and the items inside them.
- Values that are not parts of one whole, such as rates or scores.
- Negative values. Tiles with a value of zero or less are dropped, so they appear in neither the plot nor the table.
- Fewer than 5 parts: use `proportion-bar` or `donut-chart`.

## Content rules

1. The title of the chart or the `label` states what the whole is and the period: "Service spend by account and service, October 2026".
2. The `summary` is one sentence with a figure: "Compute is 46% of total spend."
3. Group names are the names people use: "Ridgeline Outfitters". Item names are short because they are cut to fit a tile.
4. Currency shows whole dollars. Use the same number format in the legend, the tooltip, and the table.
5. Text never takes a series color. The fill of a tile and the legend swatch carry the group.
6. A treemap with more than 8 groups states in its summary or title that the smallest groups are combined as "Other".

## Accessibility

- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every value with its share of the total.
- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: every group is named in the legend with its total, and every tile is named in the tooltip and the table.
- 1.4.3 Contrast (minimum): white labels on the fills and dark labels on the gold slot have at least 4.5:1 contrast.
- 1.4.11 Non-text contrast: each fill has at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every tile can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the line that opens the data table is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each tile reading.
- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.

## Related items

- `bar-chart`: comparing exact values.
- `horizontal-bar-chart`: comparing exact values with long names.
- `stacked-bar-chart`: parts of a whole with few parts.
- `donut-chart`: parts of a whole with few parts and a total in the center.
- `proportion-bar`: 2 to 4 parts in one bar.
- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `chart-with-table-fallback`: the rules for the summary and the data table.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
