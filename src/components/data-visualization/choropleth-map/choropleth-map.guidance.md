## When to use

- Show how one value varies across the US states, such as orders for each 1,000 shoppers.
- Find which parts of the country have high or low values. Every state has the same size, so a small state is as visible as a large one.
- Show data for some states only. States with no value show as "No data".

## When not to use

- Comparing exact values or ranking states: use `bar-chart` or `horizontal-bar-chart`. The map shows 2 to 6 classes.
- A map of the true shape or size of states. The tile map approximates position and does not show state size or shape.
- Places other than the 50 states, such as cities, countries, the District of Columbia, US territories, or accounts.
- Change over time: use `line-chart`, or show 1 map for each period.
- A geographic outline (boundary) version. It needs authoritative state boundary data from a map data provider and is not part of this release.
- A value that has no meaning for a place, such as account spend.

## Content rules

1. The title of the chart or the `label` states what is mapped, the unit, and the period: "Orders for each 1,000 shoppers, 2026".
2. The `summary` is one sentence with a figure: "Orders per 1,000 shoppers were highest in New York, at 26.4."
3. Say in the title or the summary when states have no data, and why if it is known.
4. Use the same number format in the legend, the tile values, the tooltip, and the table.
5. The map is a grid of equal tiles. Do not describe a tile as the size or shape of a state.
6. Use the same class edges in maps that are compared, by setting the same data range.

## Accessibility

- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every state and its value.
- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: each tile has its abbreviation, the legend names each class range, and "No data" tiles have a dashed outline as well as a fill. The tooltip and the table state every value.
- 1.4.3 Contrast (minimum): the label on each tile has at least 4.5:1 contrast with its fill in both modes.
- 1.4.11 Non-text contrast: the darkest and lightest classes have at least 3:1 contrast with the surface or are separated from it by the tile outline.
- 2.1.1 Keyboard: every state can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each state reading.
- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.

## Related items

- `bar-chart`: comparing exact values.
- `horizontal-bar-chart`: ranking states.
- `heatmap`: a value for each pair of categories.
- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `chart-with-table-fallback`: the rules for the summary and the data table.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
