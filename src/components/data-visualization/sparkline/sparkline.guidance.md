## When to use

- Beside a number in a tile, a table cell, or a sentence, to show which way it moved: "$1,980" with the last 30 days.
- A row of many small trends that the reader compares by shape, such as spend per project.

## When not to use

- The reader needs to read a value or a date from the line: use `line-chart`.
- The data has fewer than 5 points. State the numbers in text.
- The trend is the main content of a page or a card: use `line-chart`.

## Content rules

1. The `label` names the measure and the period: "Spend, last 30 days".
2. The number beside the sparkline states the latest value. The sparkline does not repeat it.
3. Use the same `color` slot for the same measure everywhere in an application.
4. Do not use a sparkline to show a value that needs a scale. Link to the `line-chart` instead.

## Accessibility

- 1.1.1 Non-text content: the sparkline has a text alternative that gives the first, last, lowest, and highest values.
- 1.4.1 Use of color: the shape of the line carries the trend. The name carries the values.
- 1.4.11 Non-text contrast: the series color has at least 3:1 contrast with the surface in both modes.
- 1.3.1 Info and relationships: the drawing has `role="img"`, or is hidden when decorative.
- ARIA pattern: None.

## Related items

- `line-chart`: the full chart with axes, tooltip, and table.
- `stat-block`, `metric-card`: tiles that hold a number and a sparkline.
- `data-table`: a sparkline may sit in a table cell.
