## When to use

- A queue the reader works through one record at a time, such as access requests waiting for approval.
- A set of 5 to 50 records where each record is short enough to identify in 2 lines.
- A task where the reader compares the record they are reading with its neighbors in the list.

## When not to use

- A list of many records with sortable columns and filters: use a `data-table` with a `filter-bar`, and link each row to a page of its own.
- A record that needs the whole screen, such as a long form: give it a page of its own.
- A detail that the reader opens briefly, such as a preview: use a panel that opens beside the list (`split-panel-screen`).

## Content rules

1. The item title is the name of the record: a project name, a case number, a person. It is never "Request 1".
2. The item metadata is 1 line with the 2 facts that tell items apart: "Editor for Marcus Webb, October 29, 2026".
3. The status is a `status` with `form="pill"` and words: "Waiting for approval", "Approved".
4. The primary action names the result: "Approve request". Secondary actions follow in descending order of use.
5. The back link names the list: "Back to access requests".

## Accessibility

- 4.1.2 Name, role, value: the list is a `listbox` named by the list header, each item is an `option` with `aria-selected`, and only the selected item has `tabindex="0"`.
- 1.4.1 Use of color: the selected item has a bar and a bold title in addition to the background.
- 2.1.1 Keyboard: Down Arrow and Up Arrow select the next and the previous item, Home and End the first and the last, and Enter or Space opens the detail view below the wide range.
- 2.4.3 Focus order: focus moves to the detail heading when the detail view opens, and to the selected item when the list view returns.
- 4.1.3 Status messages: record changes are announced in the polite status region.
- 1.3.1 Info and relationships: the list header and the detail title are headings at the level of `heading-level` (1 to 6, default 2).
- 1.4.10 Reflow: 1 pane at 320 CSS pixels.
- ARIA pattern: Listbox, with selection that follows focus.

## Related items

- `app-shell`: the frame around the layout.
- `status`, `key-value-list`, `button`: the parts of an item and of the detail.
- `empty-state`: the empty list.
- `data-table`, `filter-bar`: the list as a page of its own.
- `split-panel-screen`: a panel that opens beside the content.
