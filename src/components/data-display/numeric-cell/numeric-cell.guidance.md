## When to use

- Hold a number in a `table` cell, such as a cost, a count, or a percentage.
- Align the header of a numeric column with its cells.
- Mark a total in a footer row.

## When not to use

- A number that is an identifier, such as a project number or a ZIP code: use a normal cell, because the reader does not compare it with other numbers.
- A number outside a table: use `stat-block`.
- A change between 2 values: use `delta-indicator`.

## Content rules

1. Every cell in a column uses the same number of decimals, so the digits line up.
2. The unit goes in the column name when every cell shares it. A currency symbol stays in the cell.
3. A negative number uses a minus sign: "-$1,200".
4. The header of a numeric column also has the class, so the name sits above the numbers.

## Accessibility

- 1.3.1 Info and relationships: alignment is presentation only. The cell keeps its table semantics.
- 1.4.3 Contrast (minimum): the total variant keeps `color.text.primary`, which meets 4.5:1 on the table surfaces.
- ARIA pattern: none. Do not add `aria-label` to override the number.

## Related items

- `table`: the element that holds numeric cells.
- `delta-indicator`: a change shown beside a number.
