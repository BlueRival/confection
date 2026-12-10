# status-strip

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/status-strip`
- Spec file: `src/components/data-visualization/status-strip/status-strip.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/status-strip/status-strip.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-status-strip`
- [x] Renders `bx-status-strip` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-status-strip`: settings

- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `emptyHeading` (`string`, default `'No status history yet'`): what it changes; the attribute `empty-heading`
- [ ] `emptyText` (`string`, default `''`): what it changes; the attribute `empty-text`
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [ ] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-status-strip`: events

- [ ] `bx-point-focus` (detail `string | unknown`): When a day becomes the active reading, by pointer or keyboard. detail: { index, date, status, note }.

### `bx-status-strip`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-status-strip`: parts

- [ ] part `figure`: The figure that holds the legend, the strip, the summary, and the data table.
- [ ] part `legend`: The key of the statuses.
- [ ] part `plot`: The focusable strip.
- [ ] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-status-strip`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-status-strip__block--degraded`
- [ ] modifier `.bx-status-strip__block--nodata`
- [ ] modifier `.bx-status-strip__block--operational`
- [ ] modifier `.bx-status-strip__block--outage`
- [ ] the classes of its parts: `__active`, `__block`, `__block--degraded`, `__block--nodata`, `__block--operational`, `__block--outage`, `__key`
