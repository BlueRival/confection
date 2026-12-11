# proportion-bar

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/proportion-bar`
- Spec file: `src/components/data-visualization/proportion-bar/proportion-bar.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/proportion-bar/proportion-bar.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-proportion-bar`
- [x] Renders `bx-proportion-bar` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-proportion-bar`: settings

- [x] `categoryLabel` (`string`, default `'Part'`): what it changes; the attribute `category-label`
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `dense` (`boolean`, default `false`): what it changes; the attribute `dense`, which the component writes back
- [ ] `form` (`string`, default `'tall'`): what it changes; the attribute `form`, which the component writes back
- [x] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [x] `hideLegend` (`boolean`, default `false`): what it changes; the attribute `hide-legend`
- [x] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [x] `unit` (`string`, default `''`): what it changes; the attribute `unit`
- [x] `valueLabel` (`string`, default `'Value'`): what it changes; the attribute `value-label`

### `bx-proportion-bar`: events

- [ ] `bx-point-focus` (detail `{ index: number; label: string; value: number; share: number; }`): When a part becomes the active reading, by pointer or keyboard. detail: { index, label, value, share }.

### `bx-proportion-bar`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-proportion-bar`: parts

- [x] part `figure`: The figure that holds the legend, the bar, the summary, and the data table.
- [x] part `legend`: The list of part names.
- [x] part `plot`: The focusable bar.
- [x] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-proportion-bar`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-proportion-bar__label--dark`
- [ ] modifier `.bx-proportion-bar__label--severity-critical`
- [ ] modifier `.bx-proportion-bar__label--severity-high`
- [ ] modifier `.bx-proportion-bar__label--severity-low`
- [ ] modifier `.bx-proportion-bar__label--severity-medium`
- [ ] modifier `.bx-proportion-bar__segment--active`
- [ ] modifier `.bx-proportion-bar__segment--other`
- [ ] modifier `.bx-proportion-bar__segment--s2`
- [ ] modifier `.bx-proportion-bar__segment--s3`
- [ ] modifier `.bx-proportion-bar__segment--s4`
- [ ] modifier `.bx-proportion-bar__segment--s5`
- [ ] modifier `.bx-proportion-bar__segment--s6`
- [ ] modifier `.bx-proportion-bar__segment--s7`
- [ ] modifier `.bx-proportion-bar__segment--s8`
- [ ] modifier `.bx-proportion-bar__segment--severity-critical`
- [ ] modifier `.bx-proportion-bar__segment--severity-high`
- [ ] modifier `.bx-proportion-bar__segment--severity-low`
- [ ] modifier `.bx-proportion-bar__segment--severity-medium`
- [ ] modifier `.bx-proportion-bar__swatch--other`
- [ ] the classes of its parts: `__label`, `__label--dark`, `__label--severity-critical`, `__label--severity-high`, `__label--severity-low`, `__label--severity-medium`, `__segment`, `__segment--active`, `__segment--other`, `__segment--s2`, `__segment--s3`, `__segment--s4`, `__segment--s5`, `__segment--s6`, `__segment--s7`, `__segment--s8`, `__segment--severity-critical`, `__segment--severity-high`, `__segment--severity-low`, `__segment--severity-medium`, `__swatch--other`
