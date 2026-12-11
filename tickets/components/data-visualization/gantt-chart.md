# gantt-chart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/gantt-chart`
- Spec file: `src/components/data-visualization/gantt-chart/gantt-chart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/gantt-chart/gantt-chart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-gantt-chart`
- [x] Renders `bx-gantt-chart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-gantt-chart`: settings

- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `dependencies` (`boolean`, default `true`): what it changes; the attribute `dependencies`
- [ ] `emptyHeading` (`string`, default `'No tasks in this plan'`): what it changes; the attribute `empty-heading`
- [ ] `emptyText` (`string`, default `''`): what it changes; the attribute `empty-text`
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [x] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `phases` (`GanttPhase[]`, default `[]`): what it changes
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `tasks` (`GanttTask[]`, default `[]`): what it changes
- [ ] `today` (`string`, default `''`): what it changes; the attribute `today`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-gantt-chart`: events

- [ ] `bx-point-focus` (detail `{ index: number; } & Partial<GanttTask>`): When a task becomes the active reading, by pointer or keyboard. detail: { index, ...task }.

### `bx-gantt-chart`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-gantt-chart`: parts

- [x] part `figure`: The figure that holds the legend, the plot, the summary, and the data table.
- [x] part `legend`: The legend of the phases.
- [x] part `plot`: The focusable plot area.
- [ ] part `reference-line`: The line that marks today.
- [x] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-gantt-chart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-gantt-chart__group-label--band`
- [ ] modifier `.bx-gantt-chart__range--outside`
- [x] modifier `.bx-gantt-chart__swatch--diamond`
- [x] modifier `.bx-gantt-chart__swatch--neutral`
- [ ] modifier `.bx-gantt-chart__task--s2`
- [ ] modifier `.bx-gantt-chart__task--s3`
- [ ] modifier `.bx-gantt-chart__task--s4`
- [ ] modifier `.bx-gantt-chart__task--s5`
- [ ] modifier `.bx-gantt-chart__task--s6`
- [ ] modifier `.bx-gantt-chart__task--s7`
- [ ] modifier `.bx-gantt-chart__task--s8`
- [ ] modifier `.bx-gantt-chart__task-label--active`
- [ ] modifier `.bx-gantt-chart__task-label--outside`
- [ ] the classes of its parts: `__arrow`, `__bar`, `__dependency`, `__group-band`, `__group-label`, `__group-label--band`, `__milestone`, `__month`, `__phase-bar`, `__progress`, `__range`, `__range--outside`, `__row-active`, `__swatch--diamond`, `__swatch--neutral`, `__task`, `__task--s2`, `__task--s3`, `__task--s4`, `__task--s5`, `__task--s6`, `__task--s7`, `__task--s8`, `__task-label`, `__task-label--active`, `__task-label--outside`, `__year`
