# kpi-strip

- Kind: component of the group data-display
- Element: `src/components/data-display/kpi-strip`
- Spec file: `src/components/data-display/kpi-strip/kpi-strip.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/kpi-strip/kpi-strip.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-kpi-strip`
- [x] Renders `bx-kpi-strip` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-kpi-strip`: settings

- [ ] `items` (`StatBlockData[]`, default `[]`): what it changes
- [x] `period` (`string`, default `''`): what it changes; the attribute `period`

### `bx-kpi-strip`: slots

- [x] the default slot: The stat blocks, as `bx-stat-block` tags.

### `bx-kpi-strip`: parts

- [x] part `base`: The strip. It is a container, so its columns follow its own width.
- [x] part `item`: One item of the `items` property.
- [x] part `items`: The list that holds the items.
- [x] part `period`: The period that all items share.

### `bx-kpi-strip`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__item`, `__items`, `__period`
