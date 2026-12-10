# bubble-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/bubble-chart`
- Spec file: `src/components/data-visualization/bubble-chart/bubble-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/bubble-chart/bubble-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-bubble-chart`
- [x] Renders `bx-bubble-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-bubble-chart`: settings

- [ ] `annotations` (`ScatterNote[]`, default `[]`): what it changes
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `emptyHeading` (`string`, default `'No data for this period'`): what it changes; the attribute `empty-heading`
- [ ] `emptyText` (`string`, default `''`): what it changes; the attribute `empty-text`
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [ ] `groupLabel` (`string`, default `'Group'`): what it changes; the attribute `group-label`
- [ ] `groups` (`ScatterGroupInput[]`, default `[]`): what it changes
- [ ] `hidden` (`string[]`, default `[]`): what it changes
- [ ] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [ ] `interactiveLegend` (`boolean`, default `false`): what it changes; the attribute `interactive-legend`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `nameLabel` (`string`, default `'Name'`): what it changes; the attribute `name-label`
- [ ] `references` (`ScatterReference[]`, default `[]`): what it changes
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `sizeFormat` (`string`, default `'number'`): what it changes; the attribute `size-format`
- [ ] `sizeLabel` (`string`, default `'Size'`): what it changes; the attribute `size-label`
- [ ] `sizeUnit` (`string`, default `''`): what it changes; the attribute `size-unit`
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`
- [ ] `xFormat` (`string`, default `'number'`): what it changes; the attribute `x-format`
- [ ] `xLabel` (`string`, default `'X'`): what it changes; the attribute `x-label`
- [ ] `xUnit` (`string`, default `''`): what it changes; the attribute `x-unit`
- [ ] `yLabel` (`string`, default `'Y'`): what it changes; the attribute `y-label`

### `bx-bubble-chart`: events

- [ ] `bx-point-focus` (detail `string | unknown`): When a mark becomes the active reading, by pointer or keyboard. detail: { index, ...item }, the data item with its index.

### `bx-bubble-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-bubble-chart`: parts

- [ ] part `figure`: The figure that holds the legend, the plot, the summary, and the data table.
- [ ] part `legend`: The legend of the groups and the size key.
- [ ] part `plot`: The focusable plot area.
- [ ] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-bubble-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-bubble-chart__bubble--other`
- [ ] modifier `.bx-bubble-chart__bubble--s2`
- [ ] modifier `.bx-bubble-chart__bubble--s3`
- [ ] modifier `.bx-bubble-chart__bubble--s4`
- [ ] modifier `.bx-bubble-chart__bubble--s5`
- [ ] modifier `.bx-bubble-chart__bubble--s6`
- [ ] modifier `.bx-bubble-chart__bubble--s7`
- [ ] modifier `.bx-bubble-chart__bubble--s8`
- [ ] the classes of its parts: `__bubble`, `__bubble--other`, `__bubble--s2`, `__bubble--s3`, `__bubble--s4`, `__bubble--s5`, `__bubble--s6`, `__bubble--s7`, `__bubble--s8`, `__key`, `__key-circle`, `__key-value`
