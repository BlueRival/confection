## When to use

- Show the exact value of a bar, column, point, or segment while the pointer is over it or the arrow keys have reached it.
- Show every part of a stacked bar in one panel.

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
- `bar-chart`, `horizontal-bar-chart`, `column-chart`, `stacked-bar-chart`, `donut-chart`, `line-chart`: show it.
- `chart-data-table`: the same values without a pointer.
