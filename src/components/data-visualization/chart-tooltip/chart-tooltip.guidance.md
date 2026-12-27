## When to use

- A chart that you draw yourself, to show the exact value of a mark while the pointer is over it or the arrow keys have reached it.

### With a chart of the library

There is nothing to do. The chart makes the tooltip, places it beside the mark and keeps it inside the chart.

- With a pointer: move over the chart.
- With a keyboard: press Tab to reach the chart, then the arrow keys. Home and End go to the first and the last mark. Escape hides the tooltip.
- `format` sets how the value is written: `number`, `currency` or `percent`. `unit` adds a word after it, such as "ms". The axis, the tooltip and the table use the same format. A scatter plot has `xFormat` and `xUnit` for its horizontal axis.
- The charts without a tooltip are `mini-bars`, `percent-sparkline`, `ring-progress` and `sparkline`. They stand beside the number that they show.
- `echart` takes the tooltip settings of ECharts in its `option`.

### With a chart from elsewhere

1. Put the chart in an element with `position: relative`.
2. When the pointer or the arrow keys reach a mark, add a `cf-chart-tooltip` to that element, and set its `inset-inline-start` and `inset-block-start` to a place beside the mark.
3. Put the value in `cf-chart-tooltip__value` and the name in `cf-chart-tooltip__label`.
4. Write the same words to a hidden element with `aria-live="polite"`, and give the tooltip `aria-hidden="true"`.
5. Take the tooltip away when the pointer or the focus leaves, and on Escape.

Add the table with `chart-with-table-fallback`.

## When not to use

- A control needs a hint: use `tooltip`.
- A value must be seen without any action: print it on the chart as a label, or put it in `chart-data-table`.
- A message must be read: use `toast` or `inline-validation-message`. A chart tooltip takes no pointer or focus.

## Content rules

1. The value comes first and uses the chart's number format: $73,910, 94.8%, 41.
2. The label names the mark in plain words: "Ridgeline Outfitters", "Thu, Oct 1, 2026".
3. For a part of a whole, add the share to the label: "Harbor Supply Company, 29.3% of 437".
4. Do not repeat the chart title or add a sentence. Use sentence case and no final period.

## Accessibility

- 1.4.3 Contrast (minimum): `color.text.inverse` on `color.background.inverse` meets 4.5:1 in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses it, and it stays until the pointer leaves or focus moves. It does not take the pointer, because it repeats values that the live region and the data table also give.
- 1.3.1 Info and relationships: the tooltip has no information that the reading and the data table lack.
- 4.1.3 Status messages: the live region of the chart announces the active reading, and the tooltip is hidden from assistive technology.
- ARIA pattern: none. The tooltip is a visual duplicate of the live region and has no role.

## Related items

- `tooltip`: the hint for a control.
- `line-chart`, `bar-chart`, `scatter-plot`: three of the charts that make it themselves.
- `chart-with-table-fallback`: the sentence and the table for a chart from elsewhere.
- `chart-data-table`: the same values without a pointer.
