## When to use

- A target the data should reach, such as a daily budget or a compliance floor.
- A limit the data should stay under, such as a maximum number of open findings.
- The current date on a chart with a date axis, such as a plan or a schedule.

## When not to use

- A range of acceptable values: describe the range in the `summary` and use two lines with their own labels.
- A value that is different for each category: use a second series in a line chart.
- A comparison with a previous period: use a second series with its own legend entry.
- More than 2 reference lines in one chart. A third line makes the chart hard to read.

## Content rules

1. The label names the line and gives the value: "Daily budget, $2,600" and "Finding limit, 25".
2. Use the same number format as the axis. Currency shows whole dollars.
3. Today's label is "Today". Do not print the date in the chip; the axis shows it.
4. Name what the line is, not what it means: "Compliance floor, 90%" and not "Good".

## Accessibility

- 1.1.1 Non-text content: the line is inside the `aria-hidden` plot. The chart's `summary` and data table state the reference value, such as "No account passed the $2,600 daily budget".
- 1.4.1 Use of color: the line is never read by color. The label states the name and the value, and the line style (solid or dashed) separates a target from a threshold.
- 1.4.11 Non-text contrast: the line colors have at least 3:1 contrast with the surface in both modes.
- 1.4.3 Contrast (minimum): the label text and the chip text have at least 4.5:1 contrast.
- ARIA pattern: None. The line is part of a drawing that is `aria-hidden`.

## Related items

- `bar-chart`, `column-chart`, `grouped-bar-chart`, `line-chart`, `area-chart`, `stacked-area-chart`, `scatter-plot`, `bubble-chart`: charts that take `references`.
- `gantt-chart`, `roadmap-chart`: charts that draw a today line.
- `chart-annotation`: a label attached to a point.
- `line-chart`, `area-chart`, `stacked-area-chart`: also have `reference`, for one line.
- `chart-axis`: the axis the line crosses.
