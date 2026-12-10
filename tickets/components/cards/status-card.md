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

- [ ] `datetime` (`string`, default `''`): what it changes; the attribute `datetime`
- [ ] `detail` (`string`, default `''`): what it changes; the attribute `detail`
- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `freshness` (`string`, default `''`): what it changes; the attribute `freshness`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `3`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `stale` (`boolean`, default `false`): what it changes; the attribute `stale`, which the component writes back
- [ ] `state` (`string`, default `'Unknown'`): what it changes; the attribute `state`, which the component writes back
- [ ] `variant` (`string`, default `'outlined'`): what it changes; the attribute `variant`, which the component writes back

### `bx-status-card`: slots

- [ ] the default slot: The impact: 1 to 2 sentences.

### `bx-status-card`: parts

- [ ] part `base`: The card surface.
- [ ] part `body`: The impact region.
- [ ] part `detail`: A short phrase about the state.
- [ ] part `eyebrow`: The category line above the heading.
- [ ] part `footer`: The region that holds the freshness line.
- [ ] part `freshness`: The line with the time of the last check.
- [ ] part `header`: The region that holds the eyebrow and the heading.
- [ ] part `icon`: The clock icon, or the warning icon when the status is stale.
- [ ] part `pill`: The state word with its shape and tone.
- [ ] part `status`: The row that holds the pill and the detail.
- [ ] part `title`: The heading element.

### `bx-status-card`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-status-card__freshness--stale`
- [ ] the classes of its parts: `__detail`, `__freshness`, `__freshness--stale`, `__icon`, `__status`
