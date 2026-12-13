## When to use

- Show a volume that accumulates or that matters in its size, such as stored data, active sessions, or daily spend.
- Show one series where the distance from zero is part of the message.
- Show one series with a budget or a limit drawn across it.

## When not to use

- There are 2 or more series: use `multi-series-line-chart`, or `stacked-area-chart` when they add up to a total.
- The distance from zero is not meaningful, such as a rate that stays between 97% and 99%: use `line-chart`, which can start above zero.
- The values are counts for separate periods: use `column-chart`.
- The trend sits beside a number, in a table cell or a tile: use `sparkline`.

## Content rules

1. Name the chart for what it measures and for which period: "Records data lake size, October 2026".
2. Name the series for what it measures. A single series has no legend, so the title carries the name.
3. Name a reference line with a noun and its value: "Daily budget, $2,600".
4. Write the summary as one sentence that states the finding.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the values are written as text (end label, tooltip, reading, and table), and the series is named in the chart title.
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

- `line-chart`: the same chart with a value axis that may start above zero, and with several series.
- `multi-series-line-chart`: several series on one scale.
- `stacked-area-chart`: several series stacked into a total.
- `sparkline`: the same trend with no axes.
- `chart-axis, chart-tooltip, chart-data-table`: the parts every chart shares.
