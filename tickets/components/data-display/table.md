# table

- Kind: component of the group data-display
- Element: `src/components/data-display/table`
- Spec file: `src/components/data-display/table/table.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/table/table.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-table`
- [x] Renders `bx-table` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-table`: settings

- [x] `caption` (`string`, default `''`): what it changes; the attribute `caption`
- [x] `captionEnd` (`boolean`, default `false`): what it changes; the attribute `caption-end`, which the component writes back
- [x] `captionNote` (`string`, default `''`): what it changes; the attribute `caption-note`
- [ ] `columns` (`TableColumn[]`, default `[]`): what it changes
- [x] `compact` (`boolean`, default `false`): what it changes; the attribute `compact`, which the component writes back
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `rows` (`TableCell[][]`, default `[]`): what it changes
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `skeletonRows` (`number`, default `5`): what it changes; the attribute `skeleton-rows`
- [x] `stacked` (`boolean`, default `false`): what it changes; the attribute `stacked`, which the component writes back
- [x] `striped` (`boolean`, default `false`): what it changes; the attribute `striped`, which the component writes back
- [ ] `subtotal` (`boolean`, default `false`): what it changes; the attribute `subtotal`, which the component writes back
- [ ] `totals` (`TableCell[]`, default `[]`): what it changes
- [x] `totalsLabel` (`string`, default `''`): what it changes; the attribute `totals-label`

### `bx-table`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-table`: parts

- [x] part `body`: The group that holds the data rows.
- [x] part `caption`: The caption.
- [x] part `caption-note`: The note under the title of the caption.
- [x] part `caption-title`: The title of the caption.
- [x] part `cell`: A data cell.
- [x] part `foot`: The group that holds the totals row.
- [x] part `head`: The group that holds the header row.
- [x] part `header-cell`: A column header cell.
- [x] part `row`: A data row.
- [x] part `skeleton`: 
- [x] part `table`: The table.
- [x] part `totals`: The totals row.
- [x] part `wrapper`: The scroll region around the table. It has a name and takes keyboard focus.

### `bx-table`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-table--compact`
- [x] modifier `.bx-table--stacked`
- [x] modifier `.bx-table--striped`
- [x] modifier `.bx-table__cell--row-header`
- [x] the classes of its parts: `__body`, `__caption`, `__cell`, `__cell--row-header`, `__foot`, `__head`, `__header-cell`, `__label`, `__row`, `__value`, `__wrapper`
- [ ] the states it styles by attribute: `data-label`
