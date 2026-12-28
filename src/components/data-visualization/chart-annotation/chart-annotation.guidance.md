## When to use

- One point that needs an explanation, such as a project with far more findings than its spend predicts.
- An event that explains a change in the data, such as a launch.
- At most 3 annotations in one chart.

### Charts that take notes

Set `annotations` to a list. Each note has a `text`, and it names its mark in one of three ways.

- By category, `{ label, text }`: `bar-chart`, `candlestick-chart`, `column-chart`, `combo-chart`, `grouped-bar-chart`, `throughput-chart`, `waterfall-chart`.
- By date, `{ date, text }`: `area-chart`, `burn-down-chart`, `burn-up-chart`, `line-chart`, `stacked-area-chart`.
- By point, `{ id, text }`: `bubble-chart`, `scatter-plot`.

In a chart with several series, `series` holds the key of the one that the note belongs to.

### Charts without notes

- Their marks lie close together, so a note would cover the ones beside it: `choropleth-map`, `diverging-bar-chart`, `gantt-chart`, `heatmap`, `horizontal-bar-chart`, `matrix-grid`, `pyramid-chart`, `range-bar-chart`, `region-map`, `roadmap-chart`, `stacked-bar-chart`, `stacked-column-chart`, `status-strip`, `treemap`.
- The room around the circle belongs to the names of the parts: `donut-chart`, `pie-chart`, `radar-chart`, `radial-bar-chart`, `radial-line-chart`.
- Every part already has its name and its value beside it: `alluvial-chart`, `funnel-chart`, `gauge`, `meter-and-progress-chart`, `proportion-bar`.
- A bar is a range of values and not one thing: `histogram`.
- The chart is a small picture beside a number: `mini-bars`, `percent-sparkline`, `ring-progress`, `sparkline`.
- Another component draws it: `multi-series-line-chart` holds line charts, and `echart` takes the marks of ECharts in its `option`.

For these, write the note in the `summary` of the chart.

## When not to use

- A label for every point: use direct labels or the tooltip.
- A long explanation: put it in the `summary` of the chart.
- A value to compare against: use `reference-line`.
- A range of dates or values: describe the range in the `summary`.

## Content rules

1. State the point and its reason in a fact: "Most findings: 31, after the Q3 launch". Do not write "Look here".
2. Use the same number format as the chart.
3. Name the point the way the data names it: "storefront-prod".
4. No exclamation marks, no humor, and no blame.

## Accessibility

- 1.1.1 Non-text content: the annotation is inside the `aria-hidden` plot, so the chart also reads its text with the point, shows it in the tooltip, and lists it in the data table.
- 1.4.1 Use of color: the annotation uses a ring and a line, not a color.
- 1.4.3 Contrast (minimum): the text is `color.text.primary` on `color.background.surface`.
- 1.4.11 Non-text contrast: the ring, the leader, and the box outline have at least 3:1 contrast with the surface.
- ARIA pattern: None. The annotation is part of a drawing that is `aria-hidden`.

## Related items

- `bar-chart`, `line-chart`, `scatter-plot`: a chart of each kind that takes notes.
- `reference-line`: a line at a value or a date.
- `chart-tooltip`: the hover reading that also shows the note.
- `chart-data-table`: the table that lists the note.
