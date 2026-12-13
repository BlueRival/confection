## When to use

- Compare the trend of 2 to 4 series on one scale, such as daily spend of 3 accounts.
- Compare the trend of 5 or more series without crossing lines, as small multiples that share one scale.
- Read the latest value of each series from its end label and compare the paths of the series between dates.

## When not to use

- There is 1 series: use `line-chart` with one series, or `area-chart`.
- The reader needs the total and the make-up of the total: use `stacked-area-chart`.
- The categories are not an ordered sequence of dates: use `grouped-bar-chart`.
- The reader needs exact values at a few dates: use `column-chart` or `data-table`.

## Content rules

1. Name the chart for what it measures and for which period: "Servers patched by account, October 2026".
2. Name each series with the account or system it measures, in full. A panel title is the series name.
3. Write the summary as one sentence that states the finding.
4. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row. A panel title is a real heading. The `heading-level` attribute (1 to 6, default 3) sets its level.
- 1.4.1 Use of color: every series has a line key and a name in the legend or in a panel title, and its end label and the tooltip use text tokens. Colors are never the only way to tell series apart in small multiples, because each panel is titled.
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

- `line-chart`: draws the lines; this item sets how many series one chart should hold.
- `area-chart`: one series with its area filled.
- `stacked-area-chart`: the series stacked into a total.
- `sparkline`: a trend with no axes beside a number.
- `legend`: names the series.
- `chart-axis, chart-tooltip, chart-data-table`: the parts every chart shares.
