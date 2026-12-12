## When to use

The gauge is a restrained component. It uses a large area to show 1 number, and readers judge an angle less accurately than a length. Use it only when all of these are true.

- There is 1 value.
- There are 3 or 4 named bands that matter, such as On track, Watch, and Over.
- The reader needs to know which band the value is in.

Examples: the share of the budget used, against On track, Watch, and Over; patch compliance against a target band.

## When not to use

- Progress toward a target: use `meter-and-progress-chart`, which shows the same fact in a bar that is easier to read.
- A single headline number, with or without a change: use `stat-block`, with a `delta-indicator` for the change.
- Several values: use `bar-chart` or `horizontal-bar-chart`. A gauge never has more than 1 value or needle.
- A value with no bands that matter: use `stat-block`.
- A value over time: use `line-chart` or `sparkline`.
- A value in a table row or a small space: use `meter-bar` or `percent-sparkline`.

## Content rules

1. Name the gauge for what it measures: "Share of FY2026 budget used".
2. Name each band for the action it asks for or the state it means: "On track", "Watch", "Over". Do not name a band with a color.
3. Write the summary as one sentence that states the value and its band: "62% of the budget is used, which is On track."
4. Write boundary values and the reading in the same format, such as percent.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the value and its band in text. The data table holds the value and every band.
- 1.3.1 Info and relationships: the data table uses a caption and column headers.
- 1.4.1 Use of color: each band is named in the legend with its range, and the center of the gauge names the band that holds the value.
- 1.4.3 Contrast (minimum): the reading, the band name, the boundary labels, and the summary meet 4.5:1 and use text tokens.
- 1.4.4 Resize text and 1.4.10 Reflow: the gauge redraws to the width of its container.
- 1.4.11 Non-text contrast: bands and the marker meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats values that the reading and the table also give.
- 2.1.1 Keyboard: the value and every band are reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing animates on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role `group` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through the value and the bands.

## Related items

- `meter-and-progress-chart`: progress toward a target.
- `stat-block`: a single headline number.
- `delta-indicator`: the change shown beside a headline number.
- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
- `bar-chart`: several values.
- `line-chart`: a value over time.
