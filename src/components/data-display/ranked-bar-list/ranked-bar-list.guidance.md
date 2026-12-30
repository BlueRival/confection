## When to use

- Show the top 5 accounts by monthly cloud spend.
- Show the top services by project count in a small area of a dashboard.

## When not to use

- Items with several measures: use `table`.
- Many items or a chart that needs axes: use `bar-chart` with horizontal bars.
- One value against a limit: use `progress-bar` with `measure`.
- Items with no order: use `unordered-list`.

## Content rules

1. Sort the items from the largest to the smallest before they enter the list.
2. The label is the name of the item in sentence case, such as "Harbor Supply Company".
3. The value includes the unit and uses digit grouping: "$98,400" or "212 projects".
4. Show at most 10 items. State in the heading above the list how many items it shows, such as "Top 5 accounts by spend".
5. Every item uses the same unit.

## Accessibility

- 1.3.1 Info and relationships: the list is an `ol`, so screen readers announce the rank and the count of items. The bars carry no information that the values do not, and they are hidden from assistive technology.
- 1.4.1 Use of color: the value of each item is written as text.
- 1.4.11 Non-text contrast: the fill meets 3:1 on the track and on the surface in both modes.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` and `color.background.canvas` in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the content wraps and does not overflow at 320 CSS pixels and 200 percent text.
- In forced colors mode the bar has an outline and the fill uses the highlight color.
- ARIA pattern: none.

## Related items

- `bar-chart`: a full chart with axes.
- `progress-bar`: one value against a limit, with `measure`.
- `table`: items with several measures.
- `key-value-list`: pairs with no bars.
