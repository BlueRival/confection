## When to use

- A `data-table` has 6 or more columns and different people need different ones, such as project, account, owner, environment, monthly cost, budget, and last scan.
- Expert users work with the table every day and want to keep the columns they need.

## When not to use

- A table with 5 or fewer columns: show every column.
- The user reorders or resizes columns: this version only shows and hides.
- The choice filters rows, not columns: use the filters of `filtering-and-search`.
- The columns are the same for every reader: remove the ones nobody needs.

## Content rules

1. The trigger label is "Columns". The legend is "Show columns".
2. An option is the exact header text of its column.
3. The reset button is "Reset to default". The status reads "5 of 7 columns shown".
4. The hint of a locked column is "Always shown".

## Accessibility

- 1.3.1 Info and relationships: the checkboxes are in a `fieldset` with a legend.
- 1.4.1 Use of color: a checked option shows a check mark, not only a fill.
- 1.4.3 Contrast (minimum): text meets 4.5:1 in every state in both modes.
- 2.1.1 Keyboard: every action works from the keyboard.
- 2.4.3 Focus order: focus stays on the control that was used. Escape returns focus to the trigger.
- 2.5.8 Target size (minimum): the trigger and every option row are at least 40 px tall.
- 4.1.2 Name, role, value: the trigger sets `aria-expanded` and `aria-controls`. Disabled checkboxes set `disabled`.
- 4.1.3 Status messages: the status text is a live region.
- ARIA pattern: Disclosure (WAI-ARIA Authoring Practices).

## Related items

- `data-table`: the table whose columns it shows and hides.
- `selectable-table`: a data table with row selection. The chooser works with it.
- `checkbox`: the options.
- `filtering-and-search`: filters rows.
