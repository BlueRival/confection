# grouped-bar-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/grouped-bar-chart`
- Spec file: `src/components/data-visualization/grouped-bar-chart/grouped-bar-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/grouped-bar-chart/grouped-bar-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-grouped-bar-chart`
- [x] Renders `bx-grouped-bar-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-grouped-bar-chart`: settings

- [ ] `annotations` (`BarAnnotation[]`, default `[]`): what it changes
- [x] `categoryLabel` (`string`, default `'Category'`): what it changes; the attribute `category-label`
- [ ] `color` (`number`, default `1`): what it changes; the attribute `color`
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [x] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [x] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `labels` (`string`, default `'auto'`): what it changes; the attribute `labels`
- [ ] `references` (`ChartReference[]`, default `[]`): what it changes
- [ ] `series` (`BarSeries[]`, default `[]`): what it changes
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [x] `unit` (`string`, default `''`): what it changes; the attribute `unit`
- [ ] `valueLabel` (`string`, default `'Value'`): what it changes; the attribute `value-label`

### `bx-grouped-bar-chart`: events

- [ ] `bx-point-focus` (detail `string | unknown`): When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value }.

### `bx-grouped-bar-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-grouped-bar-chart`: parts

- [x] part `figure`: The figure that holds the legend, the plot, the summary, and the data table.
- [x] part `legend`: The list of series.
- [x] part `plot`: The focusable plot area.
- [x] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-grouped-bar-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-grouped-bar-chart__key--s2`
- [ ] modifier `.bx-grouped-bar-chart__key--s3`
- [ ] modifier `.bx-grouped-bar-chart__key--s4`
- [ ] modifier `.bx-grouped-bar-chart__key--s5`
- [ ] modifier `.bx-grouped-bar-chart__key--s6`
- [ ] modifier `.bx-grouped-bar-chart__key--s7`
- [ ] modifier `.bx-grouped-bar-chart__key--s8`
- [ ] the classes of its parts: `__key`, `__key--s2`, `__key--s3`, `__key--s4`, `__key--s5`, `__key--s6`, `__key--s7`, `__key--s8`, `__tip`, `__tip-row`, `__tip-value`, `__value`
