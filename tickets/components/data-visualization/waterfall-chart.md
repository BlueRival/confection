# waterfall-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/waterfall-chart`
- Spec file: `src/components/data-visualization/waterfall-chart/waterfall-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/waterfall-chart/waterfall-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-waterfall-chart`
- [x] Renders `bx-waterfall-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-waterfall-chart`: settings

- [ ] `categoryLabel` (`string`, default `'Step'`): what it changes; the attribute `category-label`
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [ ] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-waterfall-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; label: string; value: number; total: number; }`): When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value, total }.

### `bx-waterfall-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-waterfall-chart`: parts

- [ ] part `figure`: The figure that holds the legend, the plot, the summary, and the data table.
- [ ] part `legend`: The key to total, increase, and decrease.
- [ ] part `plot`: The focusable plot area.
- [ ] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-waterfall-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-waterfall-chart__bar--active`
- [ ] modifier `.bx-waterfall-chart__bar--decrease`
- [ ] modifier `.bx-waterfall-chart__bar--increase`
- [ ] modifier `.bx-waterfall-chart__bar--total`
- [ ] modifier `.bx-waterfall-chart__key--decrease`
- [ ] modifier `.bx-waterfall-chart__key--increase`
- [ ] modifier `.bx-waterfall-chart__key--total`
- [ ] the classes of its parts: `__bar`, `__bar--active`, `__bar--decrease`, `__bar--increase`, `__bar--total`, `__connector`, `__key--decrease`, `__key--increase`, `__key--total`, `__value`
