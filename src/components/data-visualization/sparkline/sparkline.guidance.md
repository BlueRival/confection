## When to use

- Beside a number in a tile, a table cell, or a sentence, to show which way it moved: "$1,980" with the last 30 days.
- A row of many small trends that the reader compares by shape, such as spend per project.
- A rate beside its current value, such as backup success: set `min` to 0 and `max` to 100. Every row of a table then shares one scale, so the height of the line is the real value.
- How near a value is to a goal: set `target`, which is drawn across the scale.

## When not to use

- The reader needs to read a value or a date from the line: use `line-chart`.
- The data has fewer than 5 points. State the numbers in text.
- The trend is the main content of a page or a card: use `line-chart`.
- The changes are small next to a fixed scale, such as a rate that stays between 97% and 99%: leave out `min` and `max`.
- The value is the share of one task: use `ring-progress` or `progress-bar`.

## Content rules

1. The `label` names the measure and the period: "Spend, last 30 days".
2. The number beside the sparkline states the latest value. The sparkline does not repeat it.
3. Use the same `color` slot for the same measure everywhere in an application.
4. Write the target as text in the table or the tile when it matters, such as a "Target" column.

## Accessibility

- 1.1.1 Non-text content: the sparkline has a text alternative that gives the first, last, lowest, and highest values, and the target. A decorative sparkline is hidden when the number beside it says the same.
- 1.3.1 Info and relationships: the drawing has `role="img"`, or is hidden when decorative.
- 1.4.1 Use of color: the shape of the line carries the trend. The name carries the values.
- 1.4.4 Resize text and 1.4.10 Reflow: the size follows the text around it.
- 1.4.11 Non-text contrast: the series color has at least 3:1 contrast with the surface in both modes.
- 2.3.3 Animation from interactions: the sparkline does not animate.
- ARIA pattern: None.

## Related items

- `line-chart`: the full chart with axes, tooltip, and table.
- `mini-bars`: a tiny series of bars.
- `ring-progress`: one percent as a ring.
- `stat-block`, `metric-card`: tiles that hold a number and a sparkline.
- `data-table`: a sparkline may sit in a table cell.
