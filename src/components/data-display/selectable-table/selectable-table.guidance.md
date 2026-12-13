## When to use

- People choose several records and act on them together, such as exporting 4 service projects or requesting a review of 6 findings.
- The page needs a count of chosen rows that stays visible below the table.

## When not to use

- Nobody acts on the rows together: use `data-table` without selection, or `table`.
- The user chooses 1 record to open: use a link in the first column.
- The user edits cells in place: use `inline-edit`.
- The user acts on every record at once, with no choice: use a button in the toolbar.

## Content rules

The content rules of `data-table`, plus:

1. The summary reads "N of M" followed by the plural noun for the records and "selected": "2 of 12 projects selected".
2. Name bulk actions with a verb and a result: "Export", "Request review".

## Accessibility

The requirements of `data-table`, plus:

- 1.3.1 Info and relationships: the summary is text in the document order after the table.
- 4.1.3 Status messages: selection changes are announced by the status region of `data-table`.
- 2.5.8 Target size (minimum): each row checkbox is at least 32 px tall.
- ARIA pattern: Table (WAI-ARIA Authoring Practices). Not a grid.

## Related items

- `data-table`: the component it extends.
- `checkbox`: the look of the selection boxes.
- `column-chooser`: shows and hides columns.
