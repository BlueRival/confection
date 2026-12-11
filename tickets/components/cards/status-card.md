# status-card

- Kind: component of the group cards
- Element: `src/components/cards/status-card`
- Spec file: `src/components/cards/status-card/status-card.spec.ts`
- Run: `npm run test:elements -- src/components/cards/status-card/status-card.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-status-card`
- [x] Renders `bx-status-card` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-status-card`: settings

- [x] `datetime` (`string`, default `''`): what it changes; the attribute `datetime`
- [x] `detail` (`string`, default `''`): what it changes; the attribute `detail`
- [x] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [x] `freshness` (`string`, default `''`): what it changes; the attribute `freshness`
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `3`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `stale` (`boolean`, default `false`): what it changes; the attribute `stale`, which the component writes back
- [x] `state` (`string`, default `'Unknown'`): what it changes; the attribute `state`, which the component writes back
- [x] `variant` (`string`, default `'outlined'`): what it changes; the attribute `variant`, which the component writes back

### `bx-status-card`: slots

- [x] the default slot: The impact: 1 to 2 sentences.

### `bx-status-card`: parts

- [x] part `base`: The card surface.
- [x] part `body`: The impact region.
- [x] part `detail`: A short phrase about the state.
- [x] part `eyebrow`: The category line above the heading.
- [x] part `footer`: The region that holds the freshness line.
- [x] part `freshness`: The line with the time of the last check.
- [x] part `header`: The region that holds the eyebrow and the heading.
- [x] part `icon`: The clock icon, or the warning icon when the status is stale.
- [x] part `pill`: The state word with its shape and tone.
- [x] part `status`: The row that holds the pill and the detail.
- [x] part `title`: The heading element.

### `bx-status-card`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-status-card__freshness--stale`
- [x] the classes of its parts: `__detail`, `__freshness`, `__freshness--stale`, `__icon`, `__status`
