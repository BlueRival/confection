# heatmap

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/heatmap`
- Spec file: `src/components/data-visualization/heatmap/heatmap.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/heatmap/heatmap.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-heatmap`
- [x] Renders `bx-heatmap` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-heatmap`: settings

- [ ] `columns` (`HeatLine[]`, default `[]`): what it changes
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `emptyHeading` (`string`, default `'No data for this period'`): what it changes; the attribute `empty-heading`
- [ ] `emptyText` (`string`, default `''`): what it changes; the attribute `empty-text`
- [x] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [x] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `max` (`number | undefined`): what it changes; the attribute `max`
- [x] `min` (`number | undefined`): what it changes; the attribute `min`
- [x] `rowLabel` (`string`, default `'Row'`): what it changes; the attribute `row-label`
- [ ] `rows` (`HeatLine[]`, default `[]`): what it changes
- [ ] `scale` (`string`, default `'blue'`): what it changes; the attribute `scale`, which the component writes back
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [x] `unit` (`string`, default `''`): what it changes; the attribute `unit`
- [x] `valueLabel` (`string`, default `'Value'`): what it changes; the attribute `value-label`

### `bx-heatmap`: events

- [ ] `bx-point-focus` (detail `{ index: number; row: string; column: string; value: number | null | undefined; }`): When a cell becomes the active reading, by pointer or keyboard. detail: { index, row, column, value }.

### `bx-heatmap`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-heatmap`: parts

- [x] part `figure`: The figure that holds the scale, the plot, the summary, and the data table.
- [x] part `legend`: The color scale with its lowest and highest value.
- [x] part `plot`: The focusable grid.
- [x] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-heatmap`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-heatmap__cell--active`
- [x] modifier `.bx-heatmap__cell--blue-1`
- [x] modifier `.bx-heatmap__cell--blue-2`
- [x] modifier `.bx-heatmap__cell--blue-3`
- [x] modifier `.bx-heatmap__cell--blue-4`
- [x] modifier `.bx-heatmap__cell--blue-5`
- [x] modifier `.bx-heatmap__cell--blue-6`
- [x] modifier `.bx-heatmap__cell--blue-7`
- [x] modifier `.bx-heatmap__cell--blue-8`
- [x] modifier `.bx-heatmap__cell--blue-9`
- [ ] modifier `.bx-heatmap__cell--empty`
- [x] modifier `.bx-heatmap__cell--red-1`
- [x] modifier `.bx-heatmap__cell--red-2`
- [x] modifier `.bx-heatmap__cell--red-3`
- [x] modifier `.bx-heatmap__cell--red-4`
- [x] modifier `.bx-heatmap__cell--red-5`
- [x] modifier `.bx-heatmap__cell--red-6`
- [x] modifier `.bx-heatmap__cell--red-7`
- [x] modifier `.bx-heatmap__cell--red-8`
- [x] modifier `.bx-heatmap__cell--red-9`
- [ ] modifier `.bx-heatmap__value--high`
- [ ] modifier `.bx-heatmap__value--mid`
- [ ] the classes of its parts: `__cell`, `__cell--active`, `__cell--blue-1`, `__cell--blue-2`, `__cell--blue-3`, `__cell--blue-4`, `__cell--blue-5`, `__cell--blue-6`, `__cell--blue-7`, `__cell--blue-8`, `__cell--blue-9`, `__cell--empty`, `__cell--red-1`, `__cell--red-2`, `__cell--red-3`, `__cell--red-4`, `__cell--red-5`, `__cell--red-6`, `__cell--red-7`, `__cell--red-8`, `__cell--red-9`, `__none`, `__scale`, `__scale-svg`, `__scale-title`, `__scale-value`, `__value`, `__value--high`, `__value--mid`
