# gauge

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/gauge`
- Spec file: `src/components/data-visualization/gauge/gauge.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/gauge/gauge.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-gauge`
- [x] Renders `bx-gauge` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-gauge`: settings

- [ ] `bands` (`GaugeBand[]`, default `[]`): what it changes
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [ ] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `max` (`number`, default `100`): what it changes; the attribute `max`
- [ ] `min` (`number`, default `0`): what it changes; the attribute `min`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`
- [ ] `value` (`number`, default `0`): what it changes; the attribute `value`

### `bx-gauge`: events

- [ ] `bx-point-focus` (detail `{ index: number; label: string | undefined; value: number | undefined; }`): When the value or a band becomes the active reading, by pointer or keyboard. detail: { index, label, value }.

### `bx-gauge`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-gauge`: parts

- [ ] part `figure`: The figure that holds the legend, the plot, the summary, and the data table.
- [ ] part `legend`: The bands, each with its range.
- [ ] part `plot`: The focusable plot area.
- [ ] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-gauge`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-gauge__band--active`
- [ ] modifier `.bx-gauge__band--bad`
- [ ] modifier `.bx-gauge__band--caution`
- [ ] modifier `.bx-gauge__band--good`
- [ ] modifier `.bx-gauge__key--bad`
- [ ] modifier `.bx-gauge__key--caution`
- [ ] modifier `.bx-gauge__key--good`
- [ ] modifier `.bx-gauge__key--neutral`
- [ ] the classes of its parts: `__band`, `__band--active`, `__band--bad`, `__band--caution`, `__band--good`, `__band-name`, `__key--bad`, `__key--caution`, `__key--good`, `__key--neutral`, `__marker`, `__marker-ring`, `__reading`
