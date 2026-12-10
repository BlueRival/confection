# meter-and-progress-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/meter-and-progress-chart`
- Spec file: `src/components/data-visualization/meter-and-progress-chart/meter-and-progress-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/meter-and-progress-chart/meter-and-progress-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-meter-and-progress-chart`
- [x] Renders `bx-meter-and-progress-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-meter-and-progress-chart`: settings

- [ ] `categoryLabel` (`string`, default `'Measure'`): what it changes; the attribute `category-label`
- [ ] `color` (`number`, default `1`): what it changes; the attribute `color`
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [ ] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `max` (`number`, default `0`): what it changes; the attribute `max`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`
- [ ] `valueLabel` (`string`, default `'Value'`): what it changes; the attribute `value-label`

### `bx-meter-and-progress-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; label: string; value: number; target: number; }`): When a row becomes the active reading, by pointer or keyboard. detail: { index, label, value, target }.

### `bx-meter-and-progress-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-meter-and-progress-chart`: parts

- [ ] part `figure`: The figure that holds the rows, the summary, and the data table.
- [ ] part `plot`: The focusable plot area.
- [ ] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-meter-and-progress-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-meter-and-progress-chart__fill--active`
- [ ] modifier `.bx-meter-and-progress-chart__fill--s2`
- [ ] modifier `.bx-meter-and-progress-chart__fill--s3`
- [ ] modifier `.bx-meter-and-progress-chart__fill--s4`
- [ ] modifier `.bx-meter-and-progress-chart__fill--s5`
- [ ] modifier `.bx-meter-and-progress-chart__fill--s6`
- [ ] modifier `.bx-meter-and-progress-chart__fill--s7`
- [ ] modifier `.bx-meter-and-progress-chart__fill--s8`
- [ ] modifier `.bx-meter-and-progress-chart__track--s2`
- [ ] modifier `.bx-meter-and-progress-chart__track--s3`
- [ ] modifier `.bx-meter-and-progress-chart__track--s4`
- [ ] modifier `.bx-meter-and-progress-chart__track--s5`
- [ ] modifier `.bx-meter-and-progress-chart__track--s6`
- [ ] modifier `.bx-meter-and-progress-chart__track--s7`
- [ ] modifier `.bx-meter-and-progress-chart__track--s8`
- [ ] the classes of its parts: `__fill`, `__fill--active`, `__fill--s2`, `__fill--s3`, `__fill--s4`, `__fill--s5`, `__fill--s6`, `__fill--s7`, `__fill--s8`, `__target`, `__target-label`, `__target-ring`, `__track`, `__track--s2`, `__track--s3`, `__track--s4`, `__track--s5`, `__track--s6`, `__track--s7`, `__track--s8`
