## When to use

- Show the change in a table cell, such as "12.4%" next to a monthly cost.
- Show a change inside a list or a card where `stat-block` is too large.

## When not to use

- A headline figure with its change: use `stat-block`, which has the same delta in its footer.
- A trend over many periods: use `chart`, with `display="spark"` where there is little room.
- A status that is not a change: use `status`.

## Content rules

1. The amount states the number and the unit: "12.4%" or "38 projects". The direction comes from the mark and the hidden text, so the amount does not repeat "up" or "down".
2. Set the sentiment from what the change means to the reader and not from its sign.
3. Name the comparison period in the text next to the indicator, such as "since September".

## Accessibility

- 1.4.1 Use of color: the direction is given by the mark and by hidden text. The sentiment color is an extra cue.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` and `color.background.canvas` in both modes.
- 1.4.11 Non-text contrast: the mark meets 3:1 on its background in both modes.
- In forced colors mode the mark keeps its color.
- ARIA pattern: none. The indicator is static text.

## Related items

- `stat-block`: shows the same delta in its footer, with the same marks and colors.
- `metric-strip`: a row of stat blocks.
- `table`: the usual place for a column of indicators. A table cell takes `{ amount, direction, sentiment }` and draws one.
- `table`: a cell shows the indicator from `{ amount, direction, sentiment }`.
