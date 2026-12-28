## When to use

- Show 5 or more records that share the same fields, such as service projects, budgets, findings, or approvals.
- Let people find a record by sorting a column or by searching and filtering in the toolbar.
- Let people choose several records and act on them together, such as exporting or requesting a review.
- Show status and counts next to each record with `status`, `badge`, and `numeric-cell`.
- Let people open a row to read more about a record without leaving the table: set `expandable` and put the detail of each row in the slot `detail-<id>`.

## When not to use

- The table is a short, fixed list that nobody sorts or selects: use `table`.
- The table holds one row of totals or a few figures: use `key-value-list` or `stat-block`.
- The user edits cells in place: use `inline-edit` inside a form. This version has no inline editing.
- The data is a trend over time: use a chart.
- The content is a long reading list of articles or services: use `card` in a `grid`.

## Content rules

1. The caption names the records and the scope: "Service projects for Example Company". Do not start with "Table of".
2. Column labels are nouns in sentence case with no final punctuation: "Monthly cost", "Open findings", "Last deployed".
3. Put the record's name in the first column. It is the row header and the name of the row's checkbox.
4. Align numbers to the end and use the same number of decimals in a column. Put the unit in the label or format the value as currency: "$48,200".
5. Show a status with `status` and `form="pill"`, never with color alone. Show a count with `badge`. Write dates in full, such as "Oct 22, 2026".
6. The empty message says why the table is empty and what to do: "No projects match your filters. Clear a filter to see more projects."
7. Name bulk actions with a verb and a result: "Export", "Request review".
8. The detail of a row holds what does not fit a column: a sentence or two, a short list, or a few fields. Every fact people compare between records stays in a column.

## Accessibility

- 1.3.1 Info and relationships: a native `table` with a `caption`, `th scope="col"` headers, and the first column as `th scope="row"`.
- 1.3.2 Meaningful sequence: the DOM order is the reading order, and sticky columns do not change it.
- 1.4.10 Reflow: the table scrolls sideways inside its own region. The rest of the page does not scroll in two directions. The region has `tabindex="0"`, `role="region"`, and a name from the caption, so keyboard users can scroll it.
- 1.4.1 Use of color: a sorted column shows an arrow, a selected row shows a checked box and a leading bar, and a status shows a shape and a word.
- 2.1.1 Keyboard: every sort, selection, and bulk action works with the keyboard.
- 2.4.7 Focus visible: the focus ring meets 3:1 in both modes. The scroller ring sits inside the frame.
- 2.5.8 Target size (minimum): sort buttons, checkboxes, and links are at least 24 by 24 px.
- 4.1.2 Name, role, value: each checkbox has an accessible name ("Select storefront-prod"). Sorted headers set `aria-sort`. The button that opens a row is named after the record ("Details of storefront-prod") and says whether it is expanded. The detail comes next in the reading order.
- 4.1.3 Status messages: sort results, the selected count, and loading are announced with a polite status region.
- ARIA pattern: Table, with sortable column headers (WAI-ARIA Authoring Practices). It is not a grid, so arrow keys do not move between cells.

## Related items

- `table`: the static table that the data table builds on.
- `numeric-cell`, `status`, `badge`: the content of cells.
- `checkbox`: the look of the selection boxes.
- `pagination`: goes in the footer slot.
- `search-input`, `filter-bar`: go in the toolbar slot.
- `empty-state`: a fuller message for an empty table.
- `selectable-table`: a future item. This table already includes row selection.
- `column-chooser`: a future item that shows and hides columns.
- `inline-edit`: a future item for editing a cell in place.
