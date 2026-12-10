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

- [ ] `amount` (`string`, default `''`): what it changes; the attribute `amount`
- [ ] `direction` (`string`, default `'none'`): what it changes; the attribute `direction`, which the component writes back
- [ ] `sentiment` (`string`, default `'neutral'`): what it changes; the attribute `sentiment`, which the component writes back
- [ ] `size` (`string`, default `'medium'`): what it changes; the attribute `size`, which the component writes back

### `bx-delta-indicator`: parts

- [ ] part `amount`: The amount of the change.
- [ ] part `base`: The indicator.
- [ ] part `direction`: The visually hidden words that say the direction.

### `bx-delta-indicator`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-delta-indicator--decrease`
- [ ] modifier `.bx-delta-indicator--increase`
- [ ] modifier `.bx-delta-indicator--negative`
- [ ] modifier `.bx-delta-indicator--none`
- [ ] modifier `.bx-delta-indicator--positive`
- [ ] modifier `.bx-delta-indicator--sm`
