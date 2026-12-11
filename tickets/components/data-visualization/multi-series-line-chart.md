# multi-series-line-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/multi-series-line-chart`
- Spec file: `src/components/data-visualization/multi-series-line-chart/multi-series-line-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/multi-series-line-chart/multi-series-line-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-multi-series-line-chart`
- [x] Renders `bx-multi-series-line-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-multi-series-line-chart`: settings

- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [ ] `headingLevel` (`number`, default `3`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `layout` (`string`, default `'auto'`): what it changes; the attribute `layout`, which the component writes back
- [ ] `max` (`number | undefined`): what it changes; the attribute `max`
- [ ] `min` (`number | undefined`): what it changes; the attribute `min`
- [ ] `series` (`LineSeries[]`, default `[]`): what it changes
- [x] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`

### `bx-multi-series-line-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-multi-series-line-chart`: parts

- [x] part `base`: The chart, or the grid of panels.
- [x] part `chart`: The line chart, when there is one chart.
- [x] part `panel`: One panel of small multiples.
- [x] part `panel-chart`: The line chart of one panel.
- [x] part `title`: The name of the series, above a panel.

### `bx-multi-series-line-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__panel`, `__title`
