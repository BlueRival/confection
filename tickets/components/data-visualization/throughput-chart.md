# throughput-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/throughput-chart`
- Spec file: `src/components/data-visualization/throughput-chart/throughput-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/throughput-chart/throughput-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-throughput-chart`
- [x] Renders `bx-throughput-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-throughput-chart`: settings

- [x] `averageWeeks` (`number`, default `4`): what it changes; the attribute `average-weeks`
- [x] `categoryLabel` (`string`, default `'Week'`): what it changes; the attribute `category-label`
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [x] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [x] `itemLabel` (`string`, default `'Items completed'`): what it changes; the attribute `item-label`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `series` (`BarLineSeries[]`, default `[]`): what it changes
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [x] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-throughput-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; label: string | undefined; values: Readonly<Record<string, number | null | undefined>> | undefined; }`): When a category becomes the active reading, by pointer or keyboard. detail: { index, label, values }.

### `bx-throughput-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-throughput-chart`: parts

- [x] part `figure`: The figure that holds the legend, the plot, the summary, and the data table.
- [x] part `legend`: The key to the weekly count and the average.
- [x] part `plot`: The focusable plot area.
- [x] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-throughput-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-throughput-chart__bar--active`
- [ ] modifier `.bx-throughput-chart__bar--s2`
- [ ] modifier `.bx-throughput-chart__bar--s3`
- [ ] modifier `.bx-throughput-chart__bar--s4`
- [ ] modifier `.bx-throughput-chart__bar--s5`
- [ ] modifier `.bx-throughput-chart__bar--s6`
- [ ] modifier `.bx-throughput-chart__bar--s7`
- [ ] modifier `.bx-throughput-chart__bar--s8`
- [ ] modifier `.bx-throughput-chart__dot--s2`
- [ ] modifier `.bx-throughput-chart__dot--s3`
- [ ] modifier `.bx-throughput-chart__dot--s4`
- [ ] modifier `.bx-throughput-chart__dot--s5`
- [ ] modifier `.bx-throughput-chart__dot--s6`
- [ ] modifier `.bx-throughput-chart__dot--s7`
- [ ] modifier `.bx-throughput-chart__dot--s8`
- [ ] modifier `.bx-throughput-chart__key--bar`
- [ ] modifier `.bx-throughput-chart__key--s1`
- [ ] modifier `.bx-throughput-chart__key--s2`
- [ ] modifier `.bx-throughput-chart__key--s3`
- [ ] modifier `.bx-throughput-chart__key--s4`
- [ ] modifier `.bx-throughput-chart__key--s5`
- [ ] modifier `.bx-throughput-chart__key--s6`
- [ ] modifier `.bx-throughput-chart__key--s7`
- [ ] modifier `.bx-throughput-chart__key--s8`
- [ ] modifier `.bx-throughput-chart__line--s2`
- [ ] modifier `.bx-throughput-chart__line--s3`
- [ ] modifier `.bx-throughput-chart__line--s4`
- [ ] modifier `.bx-throughput-chart__line--s5`
- [ ] modifier `.bx-throughput-chart__line--s6`
- [ ] modifier `.bx-throughput-chart__line--s7`
- [ ] modifier `.bx-throughput-chart__line--s8`
- [ ] the classes of its parts: `__bar`, `__bar--active`, `__bar--s2`, `__bar--s3`, `__bar--s4`, `__bar--s5`, `__bar--s6`, `__bar--s7`, `__bar--s8`, `__dot`, `__dot--s2`, `__dot--s3`, `__dot--s4`, `__dot--s5`, `__dot--s6`, `__dot--s7`, `__dot--s8`, `__key--bar`, `__key--s1`, `__key--s2`, `__key--s3`, `__key--s4`, `__key--s5`, `__key--s6`, `__key--s7`, `__key--s8`, `__line`, `__line--s2`, `__line--s3`, `__line--s4`, `__line--s5`, `__line--s6`, `__line--s7`, `__line--s8`, `__ring`, `__tooltip-row`, `__value`
