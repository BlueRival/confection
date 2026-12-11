# histogram

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/histogram`
- Spec file: `src/components/data-visualization/histogram/histogram.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/histogram/histogram.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-histogram`
- [x] Renders `bx-histogram` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-histogram`: settings

- [x] `binCount` (`number`, default `0`): what it changes; the attribute `bin-count`
- [x] `binWidth` (`number`, default `0`): what it changes; the attribute `bin-width`
- [ ] `color` (`number`, default `1`): what it changes; the attribute `color`
- [x] `countLabel` (`string`, default `'Count'`): what it changes; the attribute `count-label`
- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [x] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `max` (`number | undefined`): what it changes; the attribute `max`
- [x] `min` (`number | undefined`): what it changes; the attribute `min`
- [x] `rangeLabel` (`string`, default `'Range'`): what it changes; the attribute `range-label`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [x] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-histogram`: events

- [ ] `bx-point-focus` (detail `{ index: number; from: number; to: number; count: number; }`): When a bin becomes the active reading, by pointer or keyboard. detail: { index, from, to, count }.

### `bx-histogram`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-histogram`: parts

- [x] part `figure`: The figure that holds the plot, the summary, and the data table.
- [x] part `plot`: The focusable plot area.
- [x] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-histogram`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-histogram__bar--active`
- [ ] modifier `.bx-histogram__bar--s2`
- [ ] modifier `.bx-histogram__bar--s3`
- [ ] modifier `.bx-histogram__bar--s4`
- [ ] modifier `.bx-histogram__bar--s5`
- [ ] modifier `.bx-histogram__bar--s6`
- [ ] modifier `.bx-histogram__bar--s7`
- [ ] modifier `.bx-histogram__bar--s8`
- [ ] the classes of its parts: `__bar`, `__bar--active`, `__bar--s2`, `__bar--s3`, `__bar--s4`, `__bar--s5`, `__bar--s6`, `__bar--s7`, `__bar--s8`, `__value`
