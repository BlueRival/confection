## When to use

- One point that needs an explanation, such as a project with far more findings than its spend predicts.
- An event that explains a change in the data, such as a launch.
- At most 3 annotations in one chart.

## When not to use

- A label for every point: use direct labels or the tooltip.
- A long explanation: put it in the `summary` of the chart.
- A value to compare against: use `reference-line`.
- A range of dates or values: describe the range in the `summary`.

## Content rules

1. State the point and its reason in a fact: "Most findings: 31, after the Q3 launch". Do not write "Look here".
2. Use the same number format as the chart.
3. Name the point the way the data names it: "storefront-prod".
4. No exclamation marks, no humor, and no blame.

## Accessibility

- 1.1.1 Non-text content: the annotation is inside the `aria-hidden` plot, so its text is also read with the point, shown in the tooltip, and listed in the data table.
- 1.4.1 Use of color: the annotation uses a ring and a line, not a color.
- 1.4.3 Contrast (minimum): the text is `color.text.primary` on `color.background.surface`.
- 1.4.11 Non-text contrast: the ring, the leader, and the box outline have at least 3:1 contrast with the surface.
- ARIA pattern: None. The annotation is part of a drawing that is `aria-hidden`.

## Related items

- `scatter-plot`, `bubble-chart`: charts that take `annotations`.
- `reference-line`: a line at a value or a date.
- `chart-tooltip`: the hover reading that also shows the note.
- `chart-data-table`: the table that lists the note.
