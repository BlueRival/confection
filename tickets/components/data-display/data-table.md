# data-table

- Kind: component of the group data-display
- Element: `src/components/data-display/data-table`
- Spec file: `src/components/data-display/data-table/data-table.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/data-table/data-table.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-data-table`
- [x] Renders `bx-data-table` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-data-table`: settings

- [x] `caption` (`string`, default `''`): what it changes; the attribute `caption`
- [ ] `columns` (`DataColumn[]`, default `[]`): what it changes
- [x] `density` (`string`, default `'comfortable'`): what it changes; the attribute `density`, which the component writes back
- [x] `emptyMessage` (`string`, default `'No items to show.'`): what it changes; the attribute `empty-message`
- [x] `hideCaption` (`boolean`, default `false`): what it changes; the attribute `hide-caption`, which the component writes back
- [x] `loading` (`boolean`, default `false`): what it changes; the attribute `loading`, which the component writes back
- [ ] `rows` (`DataRow[]`, default `[]`): what it changes
- [x] `selectable` (`boolean`, default `false`): what it changes; the attribute `selectable`, which the component writes back
- [ ] `selectedIds` (`(string | number)[]`, default `[]`): what it changes
- [x] `serverSide` (`boolean`, default `false`): what it changes; the attribute `server-side`, which the component writes back
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [x] `skeletonRows` (`number`, default `5`): what it changes; the attribute `skeleton-rows`
- [x] `sortDirection` (`string`, default `'none'`): what it changes; the attribute `sort-direction`, which the component writes back
- [x] `sortKey` (`string`, default `''`): what it changes; the attribute `sort-key`, which the component writes back
- [ ] `sortedRows` (`DataRow[]`, default `[]`): what it changes
- [x] `stickyFirstColumn` (`boolean`, default `false`): what it changes; the attribute `sticky-first-column`, which the component writes back
- [x] `stickyHeader` (`boolean`, default `false`): what it changes; the attribute `sticky-header`, which the component writes back
- [x] `striped` (`boolean`, default `false`): what it changes; the attribute `striped`, which the component writes back

### `bx-data-table`: events

- [ ] `bx-selection-change` (detail `{ ids: SelectedIds; }`): The selection changed. `detail.ids` lists the selected row ids.
- [ ] `bx-sort` (detail `{ key: string; direction: string; }`): The user changed the sort. `detail.key` is the column key and `detail.direction` is `ascending`, `descending`, or `none`. With `server-side`, the consumer replaces `rows`.

### `bx-data-table`: methods

- [ ] `clearSelection() => Promise<void>`: Clears the selection, fires `bx-selection-change`, and moves focus to the select all checkbox.
- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-data-table`: slots

- [x] slot `bulk-actions`: Buttons for actions on the selected rows. Shown in the bulk bar while rows are selected.
- [x] slot `footer`: Content below the table, such as `bx-pagination`.
- [x] slot `toolbar`: Search and filters above the table.

### `bx-data-table`: parts

- [x] part `base`: The outer block.
- [x] part `bulk-bar`: The bar shown while rows are selected.
- [x] part `caption`: The table caption.
- [x] part `cell`: A body cell.
- [x] part `checkbox`: A selection checkbox.
- [x] part `empty`: The empty state cell.
- [x] part `footer`: The footer area.
- [x] part `frame`: The bordered frame around the table.
- [x] part `header-cell`: A column header cell.
- [x] part `row`: A body row.
- [x] part `scroller`: The focusable region that scrolls sideways. Set `max-block-size` on it for a sticky header.
- [x] part `sort-button`: The button inside a sortable header cell.
- [x] part `table`: The native table.
- [x] part `toolbar`: The toolbar area.

### `bx-data-table`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-data-table--compact`
- [x] modifier `.bx-data-table--selectable`
- [x] modifier `.bx-data-table--sticky-first-column`
- [x] modifier `.bx-data-table--sticky-header`
- [x] modifier `.bx-data-table--striped`
- [ ] modifier `.bx-data-table__cell--end`
- [x] modifier `.bx-data-table__cell--first`
- [x] modifier `.bx-data-table__cell--lead`
- [x] modifier `.bx-data-table__footer--empty`
- [ ] modifier `.bx-data-table__frame--more-end`
- [ ] modifier `.bx-data-table__frame--more-start`
- [x] modifier `.bx-data-table__head-cell--first`
- [x] modifier `.bx-data-table__row--selected`
- [ ] modifier `.bx-data-table__skeleton--box`
- [x] modifier `.bx-data-table__sort-icon--active`
- [x] modifier `.bx-data-table__toolbar--empty`
- [ ] the classes of its parts: `__bulk`, `__bulk-actions`, `__bulk-clear`, `__bulk-count`, `__cell`, `__cell--end`, `__cell--first`, `__cell--lead`, `__checkbox`, `__empty`, `__empty-content`, `__empty-icon`, `__empty-message`, `__footer`, `__footer--empty`, `__frame`, `__frame--more-end`, `__frame--more-start`, `__head-cell`, `__head-cell--first`, `__row`, `__row--selected`, `__scroller`, `__select-cell`, `__select-head`, `__select-label`, `__skeleton`, `__skeleton--box`, `__sort`, `__sort-icon`, `__sort-icon--active`, `__table`, `__toolbar`, `__toolbar--empty`
- [ ] the states it styles by attribute: `aria-sort`
