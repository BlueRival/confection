# stacked-column-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/stacked-column-chart`
- Spec file: `src/components/data-visualization/stacked-column-chart/stacked-column-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/stacked-column-chart/stacked-column-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-stacked-column-chart`
- [x] Renders `bx-stacked-column-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-stacked-column-chart`: settings

- [ ] `categoryLabel` (`string`, default `'Date'`): what it changes; the attribute `category-label`
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [ ] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `series` (`StackSeries[]`, default `[]`): what it changes
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `sort` (`string`, default `'none'`): what it changes; the attribute `sort`
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-stacked-column-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; label: string | undefined; value: number | null | undefined; values: Record<string, number | null | undefined>; }`): When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value, values }.

### `bx-stacked-column-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-stacked-column-chart`: parts

- [ ] part `figure`: The figure that holds the legend, the plot, the summary, and the data table.
- [ ] part `legend`: The list of series.
- [ ] part `plot`: The focusable plot area.
- [ ] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-stacked-column-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__total`
