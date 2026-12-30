## When to use

- Open a report or dashboard with 2 to 4 headline figures, such as projects, spend, findings, and accounts onboarded.
- Compare figures that cover the same period and the same scope.

## When not to use

- One figure: use `stat-block`.
- Figures that each need a chart or a link: use a `stat-block` in a `card` for each, in a `grid`, as the example "Metric card" shows.
- Figures from different periods: use separate stat blocks, each with its own context.
- More than 4 figures: use a `table`.

## Content rules

1. The period names the month, quarter, or Example Company fiscal year and the comparison: "October 2026, compared with September 2026".
2. Every item in the strip uses the same period. Write the comparison in each item's context only when it differs.
3. Order the items from the most important to the least important.
4. Each stat block follows the content rules of `stat-block`.

## Accessibility

- 1.3.1 Info and relationships: the strip is a labelled group and the items are list items, so a screen reader announces the number of figures. The list keeps its role when `list-style: none` is set because the markup states `role="list"`.
- 1.4.1 Use of color: each delta has a direction mark and hidden text, as defined by `stat-block`.
- 1.4.10 Reflow: the strip is 1 column at 320 CSS pixels.
- ARIA pattern: none beyond the group label and the list role.

## Related items

- `stat-block`: the item that the strip holds.
- `card`: the panel around a stat block that has a chart or a link.
- `table`: figures that need more than 4 items or more detail.
