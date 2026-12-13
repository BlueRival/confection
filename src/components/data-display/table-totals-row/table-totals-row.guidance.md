## When to use

- Show the total of a cost, count, or quantity column, such as total monthly spend for 5 workloads.
- Show a subtotal inside a long table, such as the subtotal for one account.

## When not to use

- A figure that matters more than the table itself: use `stat-block`.
- A sum that the reader does not need to check against the rows: leave it out.
- A row of data: use a regular row of `table`.

## Content rules

1. The label starts with "Total" or "Subtotal" and names the scope: "Total, 5 workloads" or "Subtotal, Harbor Supply Company".
2. The values use the same format and unit as the column above them.
3. Leave a column with no total empty. Do not fill it with a dash.
4. A total row shows a sum that the rows above produce.

## Accessibility

- 1.3.1 Info and relationships: the label is a row header with `scope="row"`, and the row sits in `tfoot` or `tbody` of the same table so that screen readers announce the column names for each total.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` and `color.background.canvas` in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the content wraps and does not overflow at 320 CSS pixels and 200 percent text.
- ARIA pattern: none.

## Related items

- `table`: the table that holds the row.
- `numeric-cell`: end-aligns a numeric cell. The `value` part has the same alignment.
- `table-caption`: the title and note of the same table.
- `stat-block`: a single figure outside a table.
