# drill-down

- Kind: component of the group data-display
- Element: `src/components/data-display/drill-down`
- Spec file: `src/components/data-display/drill-down/drill-down.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/drill-down/drill-down.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-drill-down`
- [x] Renders `bx-drill-down` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-drill-down`: settings

- [x] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [x] `filter` (`string`, default `''`): what it changes; the attribute `filter`, which the component writes back
- [ ] `filterLabel` (`string`, default `'Filter'`): what it changes; the attribute `filter-label`
- [ ] `filters` (`DrillFilter[]`, default `[]`): what it changes
- [x] `fixedFilter` (`boolean`, default `false`): what it changes; the attribute `fixed-filter`, which the component writes back
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `level` (`string`, default `''`): what it changes; the attribute `level`, which the component writes back
- [x] `period` (`string`, default `''`): what it changes; the attribute `period`
- [ ] `trail` (`DrillLevel[]`, default `[]`): what it changes

### `bx-drill-down`: events

- [ ] `bx-drill-back` (detail `DrillChange`): The user returned to a level above. detail: { level, title, trail, filter }.
- [ ] `bx-drill-open` (detail `DrillChange`): A link in the figures opened a level. detail: { level, title, trail, filter }.
- [ ] `bx-filter-change` (detail `{ filter: string; }`): The user changed the filter. detail: { filter }. The change applies to this level and below.

### `bx-drill-down`: slots

- [x] the default slot: The figures of the level: stat blocks, a table, or a list.

### `bx-drill-down`: parts

- [x] part `breadcrumb`: The breadcrumb of the levels. Drawn below the first level.
- [x] part `context`: The line that states the carried period and filter, and holds the filter.
- [x] part `eyebrow`: The category line above the title.
- [x] part `figures`: The region that holds the figures.
- [x] part `filter`: The filter control.
- [x] part `header`: The eyebrow and the title.
- [x] part `title`: The title of the level. It takes focus when a level opens.

### `bx-drill-down`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__context`, `__context-text`, `__figures`, `__filter`, `__header`, `__item`, `__link`
