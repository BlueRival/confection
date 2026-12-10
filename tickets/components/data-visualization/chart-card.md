# chart-card

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/chart-card`
- Spec file: `src/components/data-visualization/chart-card/chart-card.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/chart-card/chart-card.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-chart-card`
- [x] Renders `bx-chart-card` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-chart-card`: settings

- [ ] `asOf` (`string`, default `''`): what it changes; the attribute `as-of`
- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `level` (`number`, default `3`): what it changes; the attribute `level`
- [ ] `source` (`string`, default `''`): what it changes; the attribute `source`
- [ ] `takeaway` (`string`, default `''`): what it changes; the attribute `takeaway`

### `bx-chart-card`: slots

- [ ] the default slot: The chart.
- [ ] slot `actions`: A `bx-dropdown-menu` of actions, such as Download CSV and View full screen.
- [ ] slot `legend`: A legend for a chart that does not draw its own.

### `bx-chart-card`: parts

- [ ] part `card`: The card.
- [ ] part `chart`: The region that holds the chart.
- [ ] part `freshness`: The line that states when the data was updated.
- [ ] part `header`: The eyebrow, title, and actions.
- [ ] part `takeaway`: The one-sentence takeaway.
- [ ] part `title`: The title.

### `bx-chart-card`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__actions`, `__chart`, `__freshness`, `__header`, `__heading`, `__legend`, `__placeholder`, `__takeaway`
