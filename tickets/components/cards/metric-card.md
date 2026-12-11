# metric-card

- Kind: component of the group cards
- Element: `src/components/cards/metric-card`
- Spec file: `src/components/cards/metric-card/metric-card.spec.ts`
- Run: `npm run test:elements -- src/components/cards/metric-card/metric-card.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-metric-card`
- [x] Renders `bx-metric-card` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-metric-card`: settings

- [x] `context` (`string`, default `''`): what it changes; the attribute `context`
- [x] `delta` (`string`, default `''`): what it changes; the attribute `delta`
- [x] `direction` (`string`, default `'none'`): what it changes; the attribute `direction`
- [x] `href` (`string`, default `''`): what it changes; the attribute `href`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `linkText` (`string`, default `''`): what it changes; the attribute `link-text`
- [x] `sentiment` (`string`, default `'neutral'`): what it changes; the attribute `sentiment`
- [x] `value` (`string`, default `''`): what it changes; the attribute `value`
- [x] `variant` (`string`, default `'outlined'`): what it changes; the attribute `variant`, which the component writes back

### `bx-metric-card`: slots

- [x] slot `chart`: A sparkline drawn as an inline svg with a text alternative, across the full width of the card.

### `bx-metric-card`: parts

- [x] part `base`: The card surface.
- [x] part `change`: The line that holds the delta and the context.
- [x] part `chart`: The region that holds the chart.
- [x] part `context`: What the change is compared with.
- [x] part `delta`: The size and direction of the change.
- [x] part `footer`: The region that holds the link.
- [x] part `icon`: The arrow icon at the end of the link.
- [x] part `label`: What the figure measures.
- [x] part `link`: The link to the report.
- [x] part `stat`: The stat block that holds the figure.
- [x] part `value`: The figure.

### `bx-metric-card`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__area`, `__chart`, `__footer`, `__icon`, `__line`, `__link`
