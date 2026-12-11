# stacked-area-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/stacked-area-chart`
- Spec file: `src/components/data-visualization/stacked-area-chart/stacked-area-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/stacked-area-chart/stacked-area-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-stacked-area-chart`
- [x] Renders `bx-stacked-area-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-stacked-area-chart`: settings

- [ ] `annotations` (`LineAnnotation[]`, default `[]`): what it changes
- [ ] `area` (`boolean`, default `false`): what it changes; the attribute `area`
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [x] `dateLabel` (`string`, default `'Date'`): what it changes; the attribute `date-label`
- [x] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [x] `hideLegend` (`boolean`, default `false`): what it changes; the attribute `hide-legend`
- [x] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `max` (`number | undefined`): what it changes; the attribute `max`
- [ ] `min` (`number | undefined`): what it changes; the attribute `min`
- [ ] `reference` (`ChartReference | null`, default `null`): what it changes
- [ ] `references` (`ChartReference[]`, default `[]`): what it changes
- [ ] `series` (`LineSeries[]`, default `[]`): what it changes
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [x] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-stacked-area-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; date: string | undefined; values: Readonly<Record<string, number | null | undefined>> | undefined; }`): When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.

### `bx-stacked-area-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-stacked-area-chart`: parts

- [x] part `figure`: The figure that holds the legend, the plot, the summary, and the data table.
- [x] part `legend`: The list of series.
- [x] part `plot`: The focusable plot area.
- [x] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-stacked-area-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-stacked-area-chart__band--s2`
- [ ] modifier `.bx-stacked-area-chart__band--s3`
- [ ] modifier `.bx-stacked-area-chart__band--s4`
- [ ] modifier `.bx-stacked-area-chart__band--s5`
- [ ] modifier `.bx-stacked-area-chart__band--s6`
- [ ] modifier `.bx-stacked-area-chart__band--s7`
- [ ] modifier `.bx-stacked-area-chart__band--s8`
- [ ] modifier `.bx-stacked-area-chart__key--s2`
- [ ] modifier `.bx-stacked-area-chart__key--s3`
- [ ] modifier `.bx-stacked-area-chart__key--s4`
- [ ] modifier `.bx-stacked-area-chart__key--s5`
- [ ] modifier `.bx-stacked-area-chart__key--s6`
- [ ] modifier `.bx-stacked-area-chart__key--s7`
- [ ] modifier `.bx-stacked-area-chart__key--s8`
- [ ] modifier `.bx-stacked-area-chart__tip-row--total`
- [ ] the classes of its parts: `__band`, `__band--s2`, `__band--s3`, `__band--s4`, `__band--s5`, `__band--s6`, `__band--s7`, `__band--s8`, `__key`, `__key--s2`, `__key--s3`, `__key--s4`, `__key--s5`, `__key--s6`, `__key--s7`, `__key--s8`, `__tip`, `__tip-row`, `__tip-row--total`, `__tip-value`
