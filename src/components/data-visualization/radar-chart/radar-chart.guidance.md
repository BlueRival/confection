## When to use

Use a radar chart only when all of these are true:

- There are at most 2 series.
- There are 3 to 6 axes.
- Every axis uses the same scale and the same unit.
- The reader needs the overall shape of the profile more than any exact value.

Example: a security posture score for 2 accounts across 5 domains, each scored from 0 to 100.

## When not to use

- Comparing values across categories: use `grouped-bar-chart`. Bars on a common baseline are easier to compare than points around a circle, and the area of a radar shape changes with the order of the axes.
- More than 2 series, or a comparison where each series needs its own reading: use small multiples. Draw 1 small `bar-chart` for each series, or 1 `chart-card` for each series in a `cf-grid`.
- More than 6 axes, or fewer than 3: use `bar-chart` or `grouped-bar-chart`. The component draws a note instead of the chart.
- Axes with different units or different scales.
- Exact values: use `bar-chart`. The radar chart has no value labels on the plot.
- Change over time: use `line-chart`.
- Parts of a whole: use `stacked-bar-chart`, `donut-chart`, or `treemap`.

## Content rules

1. The title of the chart or the `label` states what is scored and the scale: "Security posture score, 0 to 100".
2. The `summary` is one sentence with a figure: "Harbor Supply Company scores 20 points lower than Ridgeline Outfitters on logging."
3. Axis names are short nouns that fit on 2 lines. Name the axes the same way in the table.
4. Series names are the names people use: "Ridgeline Outfitters". Do not shorten them in the legend and spell them differently in the table.
5. Text never takes a series color. The line key and the vertices carry the identity.
6. Keep the axes in a fixed order that readers can learn, and use the same order in every chart that is compared.

## Accessibility

- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every value.
- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: with 2 series, each is named in the legend and in the tooltip and the table. The two series colors differ in hue and in the vertex position.
- 1.4.11 Non-text contrast: each series color has at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every axis and every series value can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the line that opens the data table is at least 24 px tall.
- 4.1.3 Status messages: the live region announces each axis reading with every series.
- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.

## Related items

- `grouped-bar-chart`: the form to use first for comparing series across categories.
- `bar-chart`: 1 small chart for each series, for small multiples, and exact values.
- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line. One for each series in small multiples.
- `chart-with-table-fallback`: the rules for the summary and the data table.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
- `line-chart`: change over time.
