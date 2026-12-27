## When to use

- Show the headline figure of a report section, such as total monthly cloud spend.
- Show a count that a reader checks often, such as the number of open security findings.
- Show a value next to its change, such as "1,284 projects, up 12 percent since September".

## When not to use

- Several stat blocks in one row that share a period: use `metric-strip`.
- A number inside a bordered panel with a chart or a link: use `metric-card`.
- A number that a reader compares across many rows: use `table` with `numeric-cell`.
- A trend over time: use a line or bar chart.

## Content rules

1. The label names the thing counted, in sentence case, with no final period. Good: "Open security findings". Bad: "Findings (open)".
2. The value uses digit grouping and no more than 3 significant digits after rounding: write "1,284", "$4.2M", or "98.6%".
3. The delta states the amount and the unit: "12.4%" or "38 projects". The direction comes from the mark and the hidden text, so the delta text does not repeat "up" or "down".
4. The context names the comparison: "since September", "vs. last Example Company fiscal year", or "source: Cloud Billing".

## Accessibility

- 1.3.1 Info and relationships: the label is in the same element group as the value and comes first in reading order.
- 1.4.1 Use of color: the delta direction is given by a mark and by hidden text, never by color alone.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` and `color.background.canvas` in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the value wraps and does not overflow at 320 CSS pixels and 200 percent text.
- ARIA pattern: none. The stat block is static text.

## Related items

- `metric-strip`: a row of stat blocks that share a period.
- `metric-card`: a stat block inside a card with an optional chart and link.
- `delta-indicator`: the delta part on its own, for use inside tables.
