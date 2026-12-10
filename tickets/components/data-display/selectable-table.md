# selectable-table

- Kind: component of the group data-display
- Element: `src/components/data-display/selectable-table`
- Spec file: `src/components/data-display/selectable-table/selectable-table.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/selectable-table/selectable-table.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-selectable-table`
- [x] Renders `bx-selectable-table` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-selectable-table`: settings

- [ ] `caption` (`string`, default `''`): what it changes; the attribute `caption`
- [ ] `columns` (`DataColumn[]`, default `[]`): what it changes
- [ ] `density` (`string`, default `'comfortable'`): what it changes; the attribute `density`, which the component writes back
- [ ] `emptyMessage` (`string`, default `'No items to show.'`): what it changes; the attribute `empty-message`
- [ ] `hideCaption` (`boolean`, default `false`): what it changes; the attribute `hide-caption`, which the component writes back
- [ ] `itemName` (`string`, default `'rows'`): what it changes; the attribute `item-name`
- [ ] `loading` (`boolean`, default `false`): what it changes; the attribute `loading`, which the component writes back
- [ ] `rows` (`DataRow[]`, default `[]`): what it changes
- [ ] `selectable` (`boolean`, default `true`): what it changes; the attribute `selectable`, which the component writes back
- [ ] `selectedIds` (`(string | number)[]`, default `[]`): what it changes
- [ ] `serverSide` (`boolean`, default `false`): what it changes; the attribute `server-side`, which the component writes back
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `skeletonRows` (`number`, default `5`): what it changes; the attribute `skeleton-rows`
- [ ] `sortDirection` (`string`, default `'none'`): what it changes; the attribute `sort-direction`, which the component writes back
- [ ] `sortKey` (`string`, default `''`): what it changes; the attribute `sort-key`, which the component writes back
- [ ] `sortedRows` (`DataRow[]`, default `[]`): what it changes
- [ ] `stickyFirstColumn` (`boolean`, default `false`): what it changes; the attribute `sticky-first-column`, which the component writes back
- [ ] `stickyHeader` (`boolean`, default `false`): what it changes; the attribute `sticky-header`, which the component writes back
- [ ] `striped` (`boolean`, default `false`): what it changes; the attribute `striped`, which the component writes back

### `bx-selectable-table`: events

- [ ] `bx-selection-change` (detail `{ ids: SelectedIds; }`): The selection changed. `detail.ids` lists the selected row ids.
- [ ] `bx-sort` (detail `{ key: string; direction: string; }`): The user changed the sort. `detail.key` is the column key and `detail.direction` is `ascending`, `descending`, or `none`. With `server-side`, the consumer replaces `rows`.

### `bx-selectable-table`: methods

- [ ] `clearSelection() => Promise<void>`: Clears the selection, fires `bx-selection-change`, and moves focus to the select all checkbox.
- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-selectable-table`: slots

- [ ] slot `bulk-actions`: Buttons for actions on the selected rows. Shown in the bulk bar while rows are selected.
- [ ] slot `footer`: Content below the table, such as `bx-pagination`.
- [ ] slot `toolbar`: Search and filters above the table.

### `bx-selectable-table`: parts

- [ ] part `base`: The outer block of the data table.
- [ ] part `checkbox`: A selection checkbox.
- [ ] part `row`: A body row.
- [ ] part `summary`: The text "2 of 12 projects selected" below the table.

### `bx-selectable-table`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__summary`
