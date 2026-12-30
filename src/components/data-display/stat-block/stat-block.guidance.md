## When to use

- Show the headline figure of a report section, such as total monthly cloud spend.
- Show a count that a reader checks often, such as the number of open security findings.
- Show a value next to its change, such as "1,284 projects, up 12 percent since September".
- Show one headline figure with a small trend and a link to its report, on a dashboard: put the stat block in a `card`, as the example "Metric card" shows.
- Show the figures of a slide, as in the example "Metrics slide", or the one figure that is the message of a slide, with `size="display"`.

## When not to use

- Several stat blocks in one row that share a period: use `metric-strip`.
- A chart that needs axes, a legend, or a data table: use `chart-layout`.
- More than 6 figures on a slide: use the example "Table slide".
- A number that a reader compares across many rows: use `table`.
- A trend over time: use a line or bar chart.

## Content rules

1. The label names the thing counted, in sentence case, with no final period. Good: "Open security findings". Bad: "Findings (open)".
2. The value uses digit grouping and no more than 3 significant digits after rounding: write "1,284", "$4.2M", or "98.6%".
3. The delta states the amount and the unit: "12.4%" or "38 projects". The direction comes from the mark and the hidden text, so the delta text does not repeat "up" or "down".
4. The context names the comparison: "since September", "vs. last Example Company fiscal year", or "source: Cloud Billing".
5. The chart shows at most 24 points and one line. It has no axis, no legend, and no tooltip. Its text alternative states the span and the direction in one sentence: "Monthly cloud spend, November 2025 to October 2026, fell from $498K to $412K".
6. A chart drawn as an svg is 5 wide to 1 high, such as `viewBox="0 0 160 32"`, and its line has `vector-effect: non-scaling-stroke`, so it keeps its thickness when the block gets wider.
7. The delta carries the change as text. The chart is a supporting picture and never the only place a fact appears.
8. The link text names the report: "View the cost report".
9. At the display size the figure has 8 characters or fewer, such as "$412K", "47", or "18 of 26". A slide has 3 to 6 figures, or 1 at the display size.

## Accessibility

- 1.1.1 Non-text content: the chart is an image with a text alternative that states the span and the trend.
- 1.3.1 Info and relationships: the label is in the same element group as the value and comes first in reading order.
- 1.4.1 Use of color: the delta direction is given by a mark and by hidden text, never by color alone.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` and `color.background.canvas` in both modes. With `variant="on-brand"`, `color.text.on-brand` meets 4.5:1 on `color.background.brand`.
- 1.4.11 Non-text contrast: the line of the chart meets 3:1 against its background in both modes.
- 2.5.8 Target size (minimum): the link under the figure is at least 24 by 24 CSS pixels.
- 1.4.4 Resize text and 1.4.10 Reflow: the value wraps and does not overflow at 320 CSS pixels and 200 percent text.
- ARIA pattern: none. The stat block is static text. A chart drawn as an svg uses `role="img"` with `aria-label`.

## Related items

- `metric-strip`: a row of stat blocks that share a period.
- `card`: the panel around a stat block, as in the example "Metric card".
- `chart` with `display="spark"`: the trend chart for the `chart` slot.
- `delta-indicator`: the delta part on its own, for use inside tables.
