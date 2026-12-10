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

- [ ] `caption` (`string`, default `''`): what it changes; the attribute `caption`
- [ ] `captionEnd` (`boolean`, default `false`): what it changes; the attribute `caption-end`, which the component writes back
- [ ] `captionNote` (`string`, default `''`): what it changes; the attribute `caption-note`
- [ ] `columns` (`TableColumn[]`, default `[]`): what it changes
- [ ] `compact` (`boolean`, default `false`): what it changes; the attribute `compact`, which the component writes back
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `rows` (`TableCell[][]`, default `[]`): what it changes
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `skeletonRows` (`number`, default `5`): what it changes; the attribute `skeleton-rows`
- [ ] `stacked` (`boolean`, default `false`): what it changes; the attribute `stacked`, which the component writes back
- [ ] `striped` (`boolean`, default `false`): what it changes; the attribute `striped`, which the component writes back
- [ ] `subtotal` (`boolean`, default `false`): what it changes; the attribute `subtotal`, which the component writes back
- [ ] `totals` (`TableCell[]`, default `[]`): what it changes
- [ ] `totalsLabel` (`string`, default `''`): what it changes; the attribute `totals-label`

### `bx-table`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-table`: parts

- [ ] part `body`: The group that holds the data rows.
- [ ] part `caption`: The caption.
- [ ] part `caption-note`: The note under the title of the caption.
- [ ] part `caption-title`: The title of the caption.
- [ ] part `cell`: A data cell.
- [ ] part `foot`: The group that holds the totals row.
- [ ] part `head`: The group that holds the header row.
- [ ] part `header-cell`: A column header cell.
- [ ] part `row`: A data row.
- [ ] part `skeleton`: 
- [ ] part `table`: The table.
- [ ] part `totals`: The totals row.
- [ ] part `wrapper`: The scroll region around the table. It has a name and takes keyboard focus.

### `bx-table`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-table--compact`
- [ ] modifier `.bx-table--stacked`
- [ ] modifier `.bx-table--striped`
- [ ] modifier `.bx-table__cell--row-header`
- [ ] the classes of its parts: `__body`, `__caption`, `__cell`, `__cell--row-header`, `__foot`, `__head`, `__header-cell`, `__label`, `__row`, `__value`, `__wrapper`
- [ ] the states it styles by attribute: `data-label`
