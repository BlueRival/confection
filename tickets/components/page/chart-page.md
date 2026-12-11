# chart-page

- Kind: component of the group page
- Element: `src/components/page/chart-page`
- Spec file: `src/components/page/chart-page/chart-page.spec.ts`
- Run: `npm run test:elements -- src/components/page/chart-page/chart-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-chart-page`, `bx-chart-page-item`
- [x] Renders `bx-chart-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-chart-page`: settings

- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [x] `filterLabel` (`string`, default `'Filters'`): what it changes; the attribute `filter-label`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `lead` (`string`, default `''`): what it changes; the attribute `lead`
- [x] `statement` (`string`, default `''`): what it changes; the attribute `statement`

### `bx-chart-page`: slots

- [x] the default slot: The charts, as `bx-chart-page-item` tags.
- [x] slot `filters`: The filter controls. They apply to every chart on the page.

### `bx-chart-page`: parts

- [x] part `base`: The page. It is a container, so its columns follow its own width.
- [x] part `filters`: The filter form.
- [x] part `grid`: The grid of charts.
- [x] part `header`: The page header.
- [x] part `statement`: The heading that says which period and scope the charts show.
- [x] part `status`: The live region that announces a change of the statement.

### `bx-chart-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-chart-page-item`: settings

- [ ] `wide` (`boolean`, default `false`): what it changes; the attribute `wide`, which the component writes back

### `bx-chart-page-item`: slots

- [ ] the default slot: The chart card.

### `bx-chart-page-item`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__filters`, `__grid`, `__statement`
