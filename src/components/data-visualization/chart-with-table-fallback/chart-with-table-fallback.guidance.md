## When to use

- Every chart, in every medium. A chart without this component is not complete.

## When not to use

- A sparkline that sits beside the number it shows. It is decorative, and the number is the text alternative.
- A chart that is only decoration and states no data. Remove it.

## Content rules

1. The summary states a finding: "Ridgeline Outfitters spent the most in October 2026, $73,910." It does not describe the chart type.
2. The toggle says "Show the data as a table". It does not change when the table is open.
3. The table caption is the name of the chart.
4. Column headers name the measure and the unit: "Spend, October 2026".
5. A value with no data shows "No data".
6. Dates in a table are written in full: "October 12, 2026".

## Accessibility

- 1.1.1 Non-text content: the summary and the table are the text alternative of the chart.
- 1.3.1 Info and relationships: the table uses `th` with `scope` for column and row headers, and a `caption`.
- 1.4.1 Use of color: each series has a name that is not its color.
- 2.1.1 Keyboard: the chart and the toggle work with the keyboard alone.
- 2.4.7 Focus visible: the chart and the toggle show the focus ring.
- 4.1.3 Status messages: a keyboard reading is announced in a polite live region.
- 1.4.10 Reflow: the table scrolls inside its own region at 320 CSS pixels.
- ARIA pattern: None. The toggle is a native `details` element.

## Related items

- `bar-chart`, `line-chart`, `column-chart`, `horizontal-bar-chart`, `stacked-bar-chart`, `donut-chart`: apply the component.
- `chart-data-table`: the table.
- `chart-card`: the card around a chart that applies the component.
