# roadmap-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/roadmap-chart`
- Spec file: `src/components/data-visualization/roadmap-chart/roadmap-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/roadmap-chart/roadmap-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-roadmap-chart`
- [x] Renders `bx-roadmap-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-roadmap-chart`: settings

- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `emptyHeading` (`string`, default `'No initiatives on the roadmap'`): what it changes; the attribute `empty-heading`
- [ ] `emptyText` (`string`, default `''`): what it changes; the attribute `empty-text`
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [ ] `from` (`string`, default `''`): what it changes; the attribute `from`
- [ ] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [ ] `initiatives` (`RoadmapInitiative[]`, default `[]`): what it changes
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `lanes` (`RoadmapLane[]`, default `[]`): what it changes
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `to` (`string`, default `''`): what it changes; the attribute `to`
- [ ] `today` (`string`, default `''`): what it changes; the attribute `today`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-roadmap-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; } & Partial<RoadmapInitiative>`): When an initiative becomes the active reading, by pointer or keyboard. detail: { index, ...initiative }.

### `bx-roadmap-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-roadmap-chart`: parts

- [ ] part `figure`: The figure that holds the key, the plot, the summary, and the data table.
- [ ] part `legend`: The key of the 3 statuses.
- [ ] part `plot`: The focusable plot area.
- [ ] part `reference-line`: The line that marks today.
- [ ] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-roadmap-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-roadmap-chart__bar--active`
- [ ] modifier `.bx-roadmap-chart__bar--done`
- [ ] modifier `.bx-roadmap-chart__bar--in-progress`
- [ ] modifier `.bx-roadmap-chart__bar--planned`
- [ ] modifier `.bx-roadmap-chart__lane-label--band`
- [ ] modifier `.bx-roadmap-chart__name--done`
- [ ] modifier `.bx-roadmap-chart__name--outside`
- [ ] modifier `.bx-roadmap-chart__ring--done`
- [ ] modifier `.bx-roadmap-chart__ring--in-progress`
- [ ] modifier `.bx-roadmap-chart__ring--planned`
- [ ] modifier `.bx-roadmap-chart__status--done`
- [ ] modifier `.bx-roadmap-chart__status--outside`
- [ ] the classes of its parts: `__bar`, `__bar--active`, `__bar--done`, `__bar--in-progress`, `__bar--planned`, `__check`, `__half`, `__key`, `__lane-band`, `__lane-label`, `__lane-label--band`, `__name`, `__name--done`, `__name--outside`, `__quarter`, `__ring`, `__ring--done`, `__ring--in-progress`, `__ring--planned`, `__status`, `__status--done`, `__status--outside`, `__year`
