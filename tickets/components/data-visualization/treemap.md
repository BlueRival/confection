# treemap

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/treemap`
- Spec file: `src/components/data-visualization/treemap/treemap.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/treemap/treemap.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-treemap`
- [x] Renders `bx-treemap` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-treemap`: settings

- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [ ] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [ ] `itemLabel` (`string`, default `'Item'`): what it changes; the attribute `item-label`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`
- [ ] `valueLabel` (`string`, default `'Value'`): what it changes; the attribute `value-label`

### `bx-treemap`: events

- [ ] `bx-point-focus` (detail `{ index: number; label: string; group: string | undefined; value: number; share: number; }`): When a tile becomes the active reading, by pointer or keyboard. detail: { index, label, group, value, share }.

### `bx-treemap`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-treemap`: parts

- [ ] part `figure`: The figure that holds the legend, the plot, the summary, and the data table.
- [ ] part `legend`: The groups, each with its total.
- [ ] part `plot`: The focusable plot area.
- [ ] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-treemap`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-treemap__amount--dark`
- [ ] modifier `.bx-treemap__key--other`
- [ ] modifier `.bx-treemap__name--dark`
- [ ] modifier `.bx-treemap__tile--active`
- [ ] modifier `.bx-treemap__tile--other`
- [ ] modifier `.bx-treemap__tile--s2`
- [ ] modifier `.bx-treemap__tile--s3`
- [ ] modifier `.bx-treemap__tile--s4`
- [ ] modifier `.bx-treemap__tile--s5`
- [ ] modifier `.bx-treemap__tile--s6`
- [ ] modifier `.bx-treemap__tile--s7`
- [ ] modifier `.bx-treemap__tile--s8`
- [ ] the classes of its parts: `__amount`, `__amount--dark`, `__key--other`, `__name`, `__name--dark`, `__tile`, `__tile--active`, `__tile--other`, `__tile--s2`, `__tile--s3`, `__tile--s4`, `__tile--s5`, `__tile--s6`, `__tile--s7`, `__tile--s8`
