# matrix-grid

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/matrix-grid`
- Spec file: `src/components/data-visualization/matrix-grid/matrix-grid.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/matrix-grid/matrix-grid.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-matrix-grid`
- [x] Renders `bx-matrix-grid` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-matrix-grid`: settings

- [ ] `columns` (`MatrixLine[]`, default `[]`): what it changes
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `emptyHeading` (`string`, default `'Nothing to compare yet'`): what it changes; the attribute `empty-heading`
- [ ] `emptyText` (`string`, default `''`): what it changes; the attribute `empty-text`
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [x] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `rowLabel` (`string`, default `'Row'`): what it changes; the attribute `row-label`
- [ ] `rows` (`MatrixLine[]`, default `[]`): what it changes
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `statuses` (`MatrixStatus[]`, default `[...DEFAULT_STATUSES]`): what it changes
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-matrix-grid`: events

- [ ] `bx-point-focus` (detail `{ index: number; row: string | undefined; column: string | undefined; status: unknown; note: unknown; }`): When a cell becomes the active reading, by pointer or keyboard. detail: { index, row, column, status, note }.

### `bx-matrix-grid`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-matrix-grid`: parts

- [x] part `figure`: The figure that holds the key, the plot, the summary, and the data table.
- [x] part `legend`: The key of the statuses.
- [x] part `plot`: The focusable grid.
- [x] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-matrix-grid`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-matrix-grid__cell--active`
- [x] modifier `.bx-matrix-grid__dot--caution`
- [x] modifier `.bx-matrix-grid__mark--bad`
- [x] modifier `.bx-matrix-grid__mark--caution`
- [x] modifier `.bx-matrix-grid__mark--good`
- [x] modifier `.bx-matrix-grid__mark--neutral`
- [x] modifier `.bx-matrix-grid__shape--bad`
- [x] modifier `.bx-matrix-grid__shape--caution`
- [x] modifier `.bx-matrix-grid__shape--good`
- [ ] modifier `.bx-matrix-grid__shape--neutral`
- [ ] the classes of its parts: `__cell`, `__cell--active`, `__dot`, `__dot--caution`, `__key`, `__mark`, `__mark--bad`, `__mark--caution`, `__mark--good`, `__mark--neutral`, `__shape`, `__shape--bad`, `__shape--caution`, `__shape--good`, `__shape--neutral`, `__text`
