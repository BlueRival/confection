# scatter-plot

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/scatter-plot`
- Spec file: `src/components/data-visualization/scatter-plot/scatter-plot.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/scatter-plot/scatter-plot.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-scatter-plot`
- [x] Renders `bx-scatter-plot` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-scatter-plot`: settings

- [ ] `annotations` (`ScatterNote[]`, default `[]`): what it changes
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `emptyHeading` (`string`, default `'No data for this period'`): what it changes; the attribute `empty-heading`
- [ ] `emptyText` (`string`, default `''`): what it changes; the attribute `empty-text`
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [x] `groupLabel` (`string`, default `'Group'`): what it changes; the attribute `group-label`
- [ ] `groups` (`ScatterGroupInput[]`, default `[]`): what it changes
- [ ] `hidden` (`string[]`, default `[]`): what it changes
- [x] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [x] `interactiveLegend` (`boolean`, default `false`): what it changes; the attribute `interactive-legend`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `nameLabel` (`string`, default `'Name'`): what it changes; the attribute `name-label`
- [ ] `references` (`ScatterReference[]`, default `[]`): what it changes
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [x] `unit` (`string`, default `''`): what it changes; the attribute `unit`
- [x] `xFormat` (`string`, default `'number'`): what it changes; the attribute `x-format`
- [x] `xLabel` (`string`, default `'X'`): what it changes; the attribute `x-label`
- [x] `xUnit` (`string`, default `''`): what it changes; the attribute `x-unit`
- [x] `yLabel` (`string`, default `'Y'`): what it changes; the attribute `y-label`

### `bx-scatter-plot`: events

- [ ] `bx-point-focus` (detail `string | unknown`): When a mark becomes the active reading, by pointer or keyboard. detail: { index, ...item }, the data item with its index.

### `bx-scatter-plot`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-scatter-plot`: parts

- [ ] part `annotation`: An annotation.
- [x] part `figure`: The figure that holds the legend, the plot, the summary, and the data table.
- [x] part `legend`: The legend of 2 or more groups.
- [x] part `plot`: The focusable plot area.
- [ ] part `reference-line`: A reference line.
- [x] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-scatter-plot`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-scatter-plot__mark--other`
- [ ] modifier `.bx-scatter-plot__mark--s2`
- [ ] modifier `.bx-scatter-plot__mark--s3`
- [ ] modifier `.bx-scatter-plot__mark--s4`
- [ ] modifier `.bx-scatter-plot__mark--s5`
- [ ] modifier `.bx-scatter-plot__mark--s6`
- [ ] modifier `.bx-scatter-plot__mark--s7`
- [ ] modifier `.bx-scatter-plot__mark--s8`
- [x] modifier `.bx-scatter-plot__swatch--diamond`
- [x] modifier `.bx-scatter-plot__swatch--neutral`
- [x] modifier `.bx-scatter-plot__swatch--triangle`
- [ ] the classes of its parts: `__active`, `__annotations`, `__axis-title`, `__legend`, `__mark`, `__mark--other`, `__mark--s2`, `__mark--s3`, `__mark--s4`, `__mark--s5`, `__mark--s6`, `__mark--s7`, `__mark--s8`, `__swatch--diamond`, `__swatch--neutral`, `__swatch--triangle`
