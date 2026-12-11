# delta-indicator

- Kind: component of the group data-display
- Element: `src/components/data-display/delta-indicator`
- Spec file: `src/components/data-display/delta-indicator/delta-indicator.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/delta-indicator/delta-indicator.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-delta-indicator`
- [x] Renders `bx-delta-indicator` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-delta-indicator`: settings

- [x] `amount` (`string`, default `''`): what it changes; the attribute `amount`
- [x] `direction` (`string`, default `'none'`): what it changes; the attribute `direction`, which the component writes back
- [x] `sentiment` (`string`, default `'neutral'`): what it changes; the attribute `sentiment`, which the component writes back
- [ ] `size` (`string`, default `'medium'`): what it changes; the attribute `size`, which the component writes back

### `bx-delta-indicator`: parts

- [x] part `amount`: The amount of the change.
- [x] part `base`: The indicator.
- [x] part `direction`: The visually hidden words that say the direction.

### `bx-delta-indicator`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-delta-indicator--decrease`
- [x] modifier `.bx-delta-indicator--increase`
- [x] modifier `.bx-delta-indicator--negative`
- [x] modifier `.bx-delta-indicator--none`
- [x] modifier `.bx-delta-indicator--positive`
- [x] modifier `.bx-delta-indicator--sm`
