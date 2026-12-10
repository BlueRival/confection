# line-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/line-chart`
- Spec file: `src/components/data-visualization/line-chart/line-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/line-chart/line-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-line-chart`
- [x] Renders `bx-line-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-line-chart`: settings

- [ ] `annotations` (`LineAnnotation[]`, default `[]`): what it changes
- [ ] `area` (`boolean`, default `false`): what it changes; the attribute `area`
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `dateLabel` (`string`, default `'Date'`): what it changes; the attribute `date-label`
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [ ] `hideLegend` (`boolean`, default `false`): what it changes; the attribute `hide-legend`
- [ ] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `max` (`number | undefined`): what it changes; the attribute `max`
- [ ] `min` (`number | undefined`): what it changes; the attribute `min`
- [ ] `reference` (`ChartReference | null`, default `null`): what it changes
- [ ] `references` (`ChartReference[]`, default `[]`): what it changes
- [ ] `series` (`LineSeries[]`, default `[]`): what it changes
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-line-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; date: string | undefined; values: Readonly<Record<string, number | null | undefined>> | undefined; }`): When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.

### `bx-line-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-line-chart`: parts

- [ ] part `figure`: The figure that holds the legend, the plot, the summary, and the data table.
- [ ] part `legend`: The legend of 2 or more series.
- [ ] part `plot`: The focusable plot area.
- [ ] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-line-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-line-chart__area--s2`
- [ ] modifier `.bx-line-chart__area--s3`
- [ ] modifier `.bx-line-chart__area--s4`
- [ ] modifier `.bx-line-chart__area--s5`
- [ ] modifier `.bx-line-chart__area--s6`
- [ ] modifier `.bx-line-chart__area--s7`
- [ ] modifier `.bx-line-chart__area--s8`
- [ ] modifier `.bx-line-chart__dot--s2`
- [ ] modifier `.bx-line-chart__dot--s3`
- [ ] modifier `.bx-line-chart__dot--s4`
- [ ] modifier `.bx-line-chart__dot--s5`
- [ ] modifier `.bx-line-chart__dot--s6`
- [ ] modifier `.bx-line-chart__dot--s7`
- [ ] modifier `.bx-line-chart__dot--s8`
- [ ] modifier `.bx-line-chart__key--s1`
- [ ] modifier `.bx-line-chart__key--s2`
- [ ] modifier `.bx-line-chart__key--s3`
- [ ] modifier `.bx-line-chart__key--s4`
- [ ] modifier `.bx-line-chart__key--s5`
- [ ] modifier `.bx-line-chart__key--s6`
- [ ] modifier `.bx-line-chart__key--s7`
- [ ] modifier `.bx-line-chart__key--s8`
- [ ] modifier `.bx-line-chart__line--s2`
- [ ] modifier `.bx-line-chart__line--s3`
- [ ] modifier `.bx-line-chart__line--s4`
- [ ] modifier `.bx-line-chart__line--s5`
- [ ] modifier `.bx-line-chart__line--s6`
- [ ] modifier `.bx-line-chart__line--s7`
- [ ] modifier `.bx-line-chart__line--s8`
- [ ] the classes of its parts: `__area`, `__area--s2`, `__area--s3`, `__area--s4`, `__area--s5`, `__area--s6`, `__area--s7`, `__area--s8`, `__crosshair`, `__dot`, `__dot--s2`, `__dot--s3`, `__dot--s4`, `__dot--s5`, `__dot--s6`, `__dot--s7`, `__dot--s8`, `__key--s1`, `__key--s2`, `__key--s3`, `__key--s4`, `__key--s5`, `__key--s6`, `__key--s7`, `__key--s8`, `__line`, `__line--s2`, `__line--s3`, `__line--s4`, `__line--s5`, `__line--s6`, `__line--s7`, `__line--s8`, `__ring`, `__tooltip-row`
