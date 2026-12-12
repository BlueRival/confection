## When to use

- Show the trend of a rate beside its current value, such as backup success, patch coverage, or MFA sign-ins.
- Compare the level of a rate across rows of a table, where every row shares the same scale.
- Show how near a rate is to a target, with the target drawn across the scale.

## When not to use

- The values are not percentages, or the changes are small next to the whole scale, such as a rate that stays between 97% and 99%: use `sparkline`, which scales to its own range.
- The reader needs to read exact values: use `line-chart` or `data-table`.
- The reader needs the trend of a count or an amount: use `sparkline`.
- The percent is the share of one task: use `ring-progress` or `progress-bar`.

## Content rules

1. Name the measure and the period in the accessible name: "Backup success, last 30 days".
2. Put the current value as text beside the sparkline, in the same row or tile.
3. Put the target as text in the table or tile when it matters, such as a "Target" column.
4. Use sentence case and no final period on the name.

## Accessibility

- 1.1.1 Non-text content: the drawing has role `img` and a name that states the label, the first, last, lowest, and highest values, and the target. A decorative sparkline is hidden from assistive technology when the number beside it says the same.
- 1.4.1 Use of color: the trend is a line position and a shape. The line color carries no status.
- 1.4.11 Non-text contrast: the line and the end dot meet 3:1 against the surface in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the size follows the text around it, 6em by 1.5em.
- 2.3.3 Animation from interactions: the sparkline does not animate.
- 4.1.2 Name, role, value: role `img` with a name.
- ARIA pattern: no APG pattern covers a sparkline.

## Related items

- `sparkline`: the same line on its own scale, for any measure.
- `line-chart`: the same trend with axes and exact values.
- `ring-progress`: one percent as a ring.
- `mini-bars`: a tiny bar series.
