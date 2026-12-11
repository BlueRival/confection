# pie-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/pie-chart`
- Spec file: `src/components/data-visualization/pie-chart/pie-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/pie-chart/pie-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-pie-chart`
- [x] Renders `bx-pie-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-pie-chart`: settings

- [x] `categoryLabel` (`string`, default `'Category'`): what it changes; the attribute `category-label`
- [ ] `centerLabel` (`string`, default `'Total'`): what it changes; the attribute `center-label`
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [x] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [x] `unit` (`string`, default `''`): what it changes; the attribute `unit`
- [x] `valueLabel` (`string`, default `'Value'`): what it changes; the attribute `value-label`

### `bx-pie-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; label: string | undefined; value: number | undefined; share: number | undefined; }`): When a part becomes the active reading, by pointer or keyboard. detail: { index, label, value, share }.

### `bx-pie-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-pie-chart`: parts

- [x] part `figure`: The figure that holds the pie, the legend, the summary, and the data table.
- [x] part `legend`: The list of parts with values and shares.
- [x] part `plot`: The focusable pie.
- [x] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-pie-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-pie-chart__label--dark`
- [ ] the classes of its parts: `__label`, `__label--dark`, `__slice`
