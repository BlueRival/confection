# character-count

- Kind: component of the group inputs
- Element: `src/components/inputs/character-count`
- Spec file: `src/components/inputs/character-count/character-count.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/character-count/character-count.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-character-count`
- [x] Renders `bx-character-count` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-character-count`: settings

- [ ] `for` (`string | undefined`): what it changes; the attribute `for`
- [x] `limit` (`number | undefined`): what it changes; the attribute `limit`

### `bx-character-count`: slots

- [x] the default slot: The field to count, when the count wraps it instead of naming it with `for`.

### `bx-character-count`: parts

- [x] part `count`: The visible count.
- [x] part `wrapper`: The box that stacks the wrapped field and the count.

### `bx-character-count`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-character-count--over`
- [x] the classes of its parts: `__wrapper`
