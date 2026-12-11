# burn-up-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/burn-up-chart`
- Spec file: `src/components/data-visualization/burn-up-chart/burn-up-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/burn-up-chart/burn-up-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-burn-up-chart`
- [x] Renders `bx-burn-up-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-burn-up-chart`: settings

- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [x] `dateLabel` (`string`, default `'Date'`): what it changes; the attribute `date-label`
- [x] `doneLabel` (`string`, default `'Completed'`): what it changes; the attribute `done-label`
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [x] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [x] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-burn-up-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; date: string | undefined; values: Record<string, number | null | undefined>; }`): When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.

### `bx-burn-up-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-burn-up-chart`: parts

- [x] part `figure`: The figure that holds the legend, the plot, the summary, and the data table.
- [x] part `legend`: The key to the completed line, the scope line, and the ideal line.
- [x] part `plot`: The focusable plot area.
- [x] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-burn-up-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-burn-up-chart__dot--s2`
- [ ] modifier `.bx-burn-up-chart__key--ideal`
- [ ] modifier `.bx-burn-up-chart__key--s1`
- [ ] modifier `.bx-burn-up-chart__key--s2`
- [ ] modifier `.bx-burn-up-chart__line--ideal`
- [ ] modifier `.bx-burn-up-chart__line--s2`
- [x] modifier `.bx-burn-up-chart__swatch--ideal`
- [ ] the classes of its parts: `__crosshair`, `__dot`, `__dot--s2`, `__key--ideal`, `__key--s1`, `__key--s2`, `__line`, `__line--ideal`, `__line--s2`, `__ring`, `__swatch--ideal`, `__tooltip-row`
