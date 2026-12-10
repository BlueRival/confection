# donut-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/donut-chart`
- Spec file: `src/components/data-visualization/donut-chart/donut-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/donut-chart/donut-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-donut-chart`
- [x] Renders `bx-donut-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-donut-chart`: settings

- [ ] `categoryLabel` (`string`, default `'Category'`): what it changes; the attribute `category-label`
- [ ] `centerLabel` (`string`, default `'Total'`): what it changes; the attribute `center-label`
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [ ] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`
- [ ] `valueLabel` (`string`, default `'Value'`): what it changes; the attribute `value-label`

### `bx-donut-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; label: string | undefined; value: number | undefined; share: number | undefined; }`): When a part becomes the active reading, by pointer or keyboard. detail: { index, label, value, share }.

### `bx-donut-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-donut-chart`: parts

- [ ] part `figure`: The figure that holds the ring, the legend, the summary, and the data table.
- [ ] part `legend`: The list of parts with values and shares.
- [ ] part `plot`: The focusable ring.
- [ ] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-donut-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-donut-chart__item--active`
- [ ] modifier `.bx-donut-chart__segment--active`
- [ ] modifier `.bx-donut-chart__segment--other`
- [ ] modifier `.bx-donut-chart__segment--s2`
- [ ] modifier `.bx-donut-chart__segment--s3`
- [ ] modifier `.bx-donut-chart__segment--s4`
- [ ] modifier `.bx-donut-chart__segment--s5`
- [ ] modifier `.bx-donut-chart__segment--s6`
- [ ] modifier `.bx-donut-chart__segment--s7`
- [ ] modifier `.bx-donut-chart__segment--s8`
- [ ] modifier `.bx-donut-chart__swatch--other`
- [ ] the classes of its parts: `__body`, `__center-label`, `__item`, `__item--active`, `__legend`, `__plot`, `__segment`, `__segment--active`, `__segment--other`, `__segment--s2`, `__segment--s3`, `__segment--s4`, `__segment--s5`, `__segment--s6`, `__segment--s7`, `__segment--s8`, `__share`, `__swatch--other`, `__total`
