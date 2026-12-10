# stacked-bar-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/stacked-bar-chart`
- Spec file: `src/components/data-visualization/stacked-bar-chart/stacked-bar-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/stacked-bar-chart/stacked-bar-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-stacked-bar-chart`
- [x] Renders `bx-stacked-bar-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-stacked-bar-chart`: settings

- [ ] `categoryLabel` (`string`, default `'Category'`): what it changes; the attribute `category-label`
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [ ] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `series` (`StackSeries[]`, default `[]`): what it changes
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `sort` (`string`, default `'total'`): what it changes; the attribute `sort`
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-stacked-bar-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; label: string | undefined; value: number | null | undefined; values: Record<string, number | null | undefined>; }`): When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value, values }.

### `bx-stacked-bar-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-stacked-bar-chart`: parts

- [ ] part `figure`: The figure that holds the legend, the plot, the summary, and the data table.
- [ ] part `legend`: The list of series.
- [ ] part `plot`: The focusable plot area.
- [ ] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-stacked-bar-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-stacked-bar-chart__key--s2`
- [ ] modifier `.bx-stacked-bar-chart__key--s3`
- [ ] modifier `.bx-stacked-bar-chart__key--s4`
- [ ] modifier `.bx-stacked-bar-chart__key--s5`
- [ ] modifier `.bx-stacked-bar-chart__key--s6`
- [ ] modifier `.bx-stacked-bar-chart__key--s7`
- [ ] modifier `.bx-stacked-bar-chart__key--s8`
- [ ] modifier `.bx-stacked-bar-chart__key--severity-critical`
- [ ] modifier `.bx-stacked-bar-chart__key--severity-high`
- [ ] modifier `.bx-stacked-bar-chart__key--severity-low`
- [ ] modifier `.bx-stacked-bar-chart__key--severity-medium`
- [ ] modifier `.bx-stacked-bar-chart__segment--active`
- [ ] modifier `.bx-stacked-bar-chart__segment--s2`
- [ ] modifier `.bx-stacked-bar-chart__segment--s3`
- [ ] modifier `.bx-stacked-bar-chart__segment--s4`
- [ ] modifier `.bx-stacked-bar-chart__segment--s5`
- [ ] modifier `.bx-stacked-bar-chart__segment--s6`
- [ ] modifier `.bx-stacked-bar-chart__segment--s7`
- [ ] modifier `.bx-stacked-bar-chart__segment--s8`
- [ ] modifier `.bx-stacked-bar-chart__segment--severity-critical`
- [ ] modifier `.bx-stacked-bar-chart__segment--severity-high`
- [ ] modifier `.bx-stacked-bar-chart__segment--severity-low`
- [ ] modifier `.bx-stacked-bar-chart__segment--severity-medium`
- [ ] modifier `.bx-stacked-bar-chart__segment-label--dark`
- [ ] modifier `.bx-stacked-bar-chart__segment-label--severity-critical`
- [ ] modifier `.bx-stacked-bar-chart__segment-label--severity-high`
- [ ] modifier `.bx-stacked-bar-chart__segment-label--severity-low`
- [ ] modifier `.bx-stacked-bar-chart__segment-label--severity-medium`
- [ ] the classes of its parts: `__key`, `__key--s2`, `__key--s3`, `__key--s4`, `__key--s5`, `__key--s6`, `__key--s7`, `__key--s8`, `__key--severity-critical`, `__key--severity-high`, `__key--severity-low`, `__key--severity-medium`, `__segment`, `__segment--active`, `__segment--s2`, `__segment--s3`, `__segment--s4`, `__segment--s5`, `__segment--s6`, `__segment--s7`, `__segment--s8`, `__segment--severity-critical`, `__segment--severity-high`, `__segment--severity-low`, `__segment--severity-medium`, `__segment-label`, `__segment-label--dark`, `__segment-label--severity-critical`, `__segment-label--severity-high`, `__segment-label--severity-low`, `__segment-label--severity-medium`, `__tip`, `__tip-row`, `__tip-value`
