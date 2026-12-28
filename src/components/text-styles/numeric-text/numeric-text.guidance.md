## When to use

- Show amounts, counts, and percentages in a list or a stack of rows outside a table.
- Show a value that changes while the reader watches, so the digits do not shift sideways.

## When not to use

- A number in a table column: use `table` with a `numeric` column.
- A large figure with a label: use `stat-block`.
- An identifier, a ZIP code, or a phone number: use `body-text`, because the reader does not compare it with others.
- A project number or a resource ID that the reader copies: use `monospace-text`.

## Content rules

1. Format the number for the reader: "$48,200", "62.5%", "1,284".
2. Use the same number of decimal places for every number in a column.
3. Put the unit in the label or in the same text, such as "$" or "%". Do not put it in a separate color.
4. A negative number uses a minus sign and not parentheses or red text alone.

## Accessibility

- 1.4.3 Contrast (minimum): `color.text.primary` meets 4.5:1 on `color.background.canvas` and `color.background.surface` in both modes.
- 1.3.1 Info and relationships: a number that belongs to a label sits in the same row, list item, or description list entry as the label.
- 1.4.4 Resize text: the text reflows at 200 percent. A number never wraps.
- ARIA pattern: none.

## Related items

- `table`: a `numeric` column has the same digits.
- `stat-block`: a large figure with a label and a change.
- `monospace-text`: identifiers that are not compared as numbers.
