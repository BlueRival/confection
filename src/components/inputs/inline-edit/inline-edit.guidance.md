## When to use

- Internal tools where staff change many short values in a table, such as the owner group or the monthly budget of each project.
- A `key-value-list` on a detail page where one value changes often, such as the display name of a project.
- Values that can be changed back with one more edit and do not start other work.

## When not to use

- Public services: the user changes values on a form page, from a page that lists every answer with a link to change it.
- A value whose change needs approval, starts a process, costs money, or cannot be undone, such as production billing or a firewall rule: open a form or a `confirmation-dialog`.
- A value with a rule that depends on other fields: open a form so the user sees all fields together.
- A value longer than 1 line, a file, or a choice of more than 7 options: open a form.
- A change to many rows at once: use a bulk action on the `data-table`.

## Content rules

1. The edit action label names the field and the row: "Edit monthly budget for storefront-prod".
2. The saved message states the result: "Monthly budget for storefront-prod changed to $60,000.00."
3. The error message is an `inline-message` that states what to fix.
4. The permission text states who can change the value: "Only project owners can change the budget." It is the `note` attribute.
5. The field name, the row name, the value, and the note are attributes. The control is the content of the `editor` slot, because it carries its own type, prefix, and input mode.

## Accessibility

- 1.3.1 Info and relationships: in the heading variant the value is a real heading element. The `heading-level` attribute (1 to 6, default 1) gives it the level that fits the page outline.
- 2.1.1 Keyboard: every step works with Enter, Escape, and Tab.
- 2.4.3 Focus order: focus moves into the editor on open and returns to the edit action on save or cancel.
- 4.1.3 Status messages: the saved result and errors are announced.
- 1.3.1 Info and relationships: the editor has a label that names the field and the row.
- 2.5.8 Target size: the edit action is at least 24 by 24 CSS pixels.
- ARIA pattern: None. Do not use the Grid pattern for editable cells unless the table is a full spreadsheet.

## Related items

- `data-table`, `key-value-list`: where a value is shown.
- `confirmation-dialog`: for a change the user must confirm.
- `toast`: the saved result.
- `text-input`, `select`, `checkbox`, `button`: the editors and actions.
