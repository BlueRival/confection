## When to use

- Show how 1 to 4 series change over dates: daily spend, open findings, request volume, or uptime.
- Compare the trend of 5 or more series without crossing lines. Each series then gets a small chart of its own, and all of them share one scale. Set `layout` to `multiples` for the same with fewer series.
- Compare a series with one fixed limit, such as a daily budget (use `reference`).
- Compare what happened with a plan that changes over the dates, such as the work left in a sprint against its ideal line (give the series of the plan `plan: true`). The example "Burn-down and burn-up" shows both charts.

## When not to use

- Values for categories with no order in time: use `bar-chart`.
- A trend inside a sentence or a tile with no axes: use `sparkline`.
- The series are parts of a total, and the total matters: use `area-chart`.
- The size of one series, from zero, is the message: use `area-chart`.
- 2 value scales in 1 chart. A line chart has 1 value axis.

## Content rules

1. The title of the chart or the `label` states what is plotted and the period: "Daily spend, October 2026".
2. The `summary` is one sentence with a figure: "Records team spend grew fastest, from about $1,620 to $1,900 a day."
3. Series names are the names people use. A series name is the heading of its small chart, so write it in full.
4. Dates are written "Oct 1" on the axis and "October 1, 2026" in the tooltip and the table.
5. Currency shows whole dollars. Use the same number format in the end labels, the tooltip, and the table.
6. Text never takes a series color. The line key and the end dot carry the identity.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.3.1 Info and relationships: the name of each small chart is a real heading. `heading-level` (1 to 6, default 3) sets its level.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every series is named in text.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role `group` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- `area-chart`: the area under the line filled, and several series stacked into a total.
- `sparkline`: a line with no axes.
- `bar-chart`: categories instead of dates.
- `chart-layout`: the title, takeaway, legend, and freshness line around the chart.
- `chart-with-table-fallback`: the rules for the summary and the data table.
- `chart-axis`, `chart-tooltip`, `legend`: the parts it reuses.
