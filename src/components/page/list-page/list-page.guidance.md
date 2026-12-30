## When to use

- A page that lists the records of 1 kind that the reader manages, such as service projects, requests, or budgets.
- 10 to many thousands of records, where the reader filters, sorts, and opens 1 record.
- A page that has 1 primary action that creates a record.

## When not to use

- Fewer than 10 records that rarely change: show them in a table on the page they belong to.
- A text search across many kinds of content: use `search-results-page`.
- A queue where the reader acts on 1 record at a time: use `list-and-detail`.
- A summary of measures: use a `metric-strip`.

## Content rules

1. The `h1` names the records in plural: "All projects". The count is a digit in parentheses.
2. The primary action names the thing to create: "Request a project". There is 1 primary action.
3. Filter labels are nouns: "Project name", "Account". The first option of a select is "All accounts".
4. The summary uses digits: "Showing 1 to 6 of 18 projects."
5. The empty text says why the list is empty and what to do, with a literal action: "Clear filters".
6. A table caption names the table: "Service projects". It is visually hidden when the `h1` names the table.

## Accessibility

- 1.3.1 Info and relationships: the filters are a `search` landmark named "Filter projects". The table has a caption and header cells with `scope`.
- 4.1.3 Status messages: the summary uses `role="status"`.
- 1.3.1 Info and relationships: the title is a heading at the level of `heading-level` (1 to 6, default 1).
- 2.1.1 Keyboard: sorting and paging work with Enter and Space.
- 1.4.1 Use of color: environment and findings have text, and the findings badge states its meaning for assistive technology.
- 1.4.10 Reflow: the table scrolls inside a focusable region. The page does not scroll sideways at 320 CSS pixels.
- 2.5.8 Target size: controls are at least 44 px on narrow and default screens.
- ARIA pattern: None of its own. For the rows, see `table`.

## Related items

- `app-shell`: the frame.
- `data-table`, `pagination`, `text-input`, `select`, `button`, `status`, `badge`: the parts.
- `empty-state`: the empty list.
- `detail-page`: the page each row opens.
- `search-results-page`: text search across content.
