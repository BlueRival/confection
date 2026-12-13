## When to use

- Show how a price moved inside each period as well as from period to period, such as a share price by day or an exchange rate by month.
- Show any measure that has a first, highest, lowest, and last value for each period, such as the depth of a queue by hour.
- The readers know this kind of chart, or the page explains it in one sentence.

## When not to use

- The reader needs only the trend: use `line-chart` with the last value of each period.
- There are only a low and a high value: use `range-bar-chart`.
- Each period has one value: use `column-chart`.
- The chart shows how often values occur: use `histogram`.
- There are more than about 40 periods: group them into longer periods, such as weeks in place of days.

## Content rules

1. Name the chart for the measure and the period: "Share price by week".
2. Write the summary as one sentence that states the main move: "The share price closed at $116 in the week of April 6, its highest close in the period."
3. Give the periods in order, oldest first, and keep a period with no values in its place so the gap shows.
4. Keep the name of each period short, such as "Mar 2" or "January". When there is no room for every name, the chart shows some of them.
5. Change the names of the four values when "Open" and "Close" do not fit the measure, such as "First" and "Last".
6. Do not describe a rise or a fall as good or bad with color. Say it in the summary.
7. Say in the summary or near the chart that the axis does not start at zero when the size of the change matters.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the four values of every period.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each period.
- 1.4.1 Use of color: a rise has a hollow body and a fall has a filled body. The legend, the tooltip, and the reading say it in words.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1 and use text tokens.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container.
- 1.4.11 Non-text contrast: candles meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats values that the reading and the table also give.
- 2.1.1 Keyboard: every period is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing in the chart is animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role `group` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: candles draw in `CanvasText`, and a rise keeps its hollow body.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its periods.

## Related items

- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
- `line-chart`: the trend of one value over time.
- `range-bar-chart`: a low and a high value for each category.
- `column-chart`: one value for each period.
