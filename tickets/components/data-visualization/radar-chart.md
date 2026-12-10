# radar-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/radar-chart`
- Spec file: `src/components/data-visualization/radar-chart/radar-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/radar-chart/radar-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-radar-chart`
- [x] Renders `bx-radar-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-radar-chart`: settings

- [ ] `categoryLabel` (`string`, default `'Measure'`): what it changes; the attribute `category-label`
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [ ] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `max` (`number | undefined`): what it changes; the attribute `max`
- [ ] `series` (`RadarSeries[]`, default `[]`): what it changes
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-radar-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; label: string | undefined; values: Readonly<Record<string, number | null | undefined>> | undefined; }`): When an axis becomes the active reading, by pointer or keyboard. detail: { index, label, values }.

### `bx-radar-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-radar-chart`: parts

- [ ] part `figure`: The figure that holds the legend, the plot, the summary, and the data table.
- [ ] part `legend`: The series.
- [ ] part `plot`: The focusable plot area.
- [ ] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-radar-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-radar-chart__area--s2`
- [ ] modifier `.bx-radar-chart__dot--s2`
- [ ] modifier `.bx-radar-chart__key--s1`
- [ ] modifier `.bx-radar-chart__key--s2`
- [ ] modifier `.bx-radar-chart__spoke--active`
- [ ] the classes of its parts: `__area`, `__area--s2`, `__dot`, `__dot--s2`, `__key--s1`, `__key--s2`, `__note`, `__ring`, `__ring-dot`, `__spoke`, `__spoke--active`, `__tick`, `__tooltip-row`
