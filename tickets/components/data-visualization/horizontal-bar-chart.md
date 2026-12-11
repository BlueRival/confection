# horizontal-bar-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/horizontal-bar-chart`
- Spec file: `src/components/data-visualization/horizontal-bar-chart/horizontal-bar-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/horizontal-bar-chart/horizontal-bar-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-horizontal-bar-chart`
- [x] Renders `bx-horizontal-bar-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-horizontal-bar-chart`: settings

- [x] `categoryLabel` (`string`, default `'Category'`): what it changes; the attribute `category-label`
- [ ] `color` (`number`, default `1`): what it changes; the attribute `color`
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [x] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [x] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `sort` (`string`, default `'value'`): what it changes; the attribute `sort`
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [x] `unit` (`string`, default `''`): what it changes; the attribute `unit`
- [x] `valueLabel` (`string`, default `'Value'`): what it changes; the attribute `value-label`

### `bx-horizontal-bar-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; } & Partial<ChartPoint>`): When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value }.

### `bx-horizontal-bar-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-horizontal-bar-chart`: parts

- [x] part `figure`: The figure that holds the plot, the summary, and the data table.
- [x] part `plot`: The focusable plot area.
- [x] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-horizontal-bar-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-horizontal-bar-chart__bar--active`
- [ ] modifier `.bx-horizontal-bar-chart__bar--s2`
- [ ] modifier `.bx-horizontal-bar-chart__bar--s3`
- [ ] modifier `.bx-horizontal-bar-chart__bar--s4`
- [ ] modifier `.bx-horizontal-bar-chart__bar--s5`
- [ ] modifier `.bx-horizontal-bar-chart__bar--s6`
- [ ] modifier `.bx-horizontal-bar-chart__bar--s7`
- [ ] modifier `.bx-horizontal-bar-chart__bar--s8`
- [ ] the classes of its parts: `__bar`, `__bar--active`, `__bar--s2`, `__bar--s3`, `__bar--s4`, `__bar--s5`, `__bar--s6`, `__bar--s7`, `__bar--s8`
