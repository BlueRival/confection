# area-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/area-chart`
- Spec file: `src/components/data-visualization/area-chart/area-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/area-chart/area-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-area-chart`
- [x] Renders `bx-area-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-area-chart`: settings

- [ ] `annotations` (`LineAnnotation[]`, default `[]`): what it changes
- [ ] `area` (`boolean`, default `true`): what it changes; the attribute `area`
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

### `bx-area-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; date: string | undefined; values: Readonly<Record<string, number | null | undefined>> | undefined; }`): When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.

### `bx-area-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-area-chart`: parts

- [ ] part `figure`: The figure that holds the plot, the summary, and the data table.
- [ ] part `plot`: The focusable plot area.
- [ ] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-area-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does
