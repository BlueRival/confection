# spinner

- Kind: component of the group feedback
- Element: `src/components/feedback/spinner`
- Spec file: `src/components/feedback/spinner/spinner.spec.ts`
- Run: `npm run test:elements -- src/components/feedback/spinner/spinner.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-spinner`
- [x] Renders `bx-spinner` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-spinner`: settings

- [x] `label` (`string`, default `'Loading'`): what it changes; the attribute `label`
- [x] `showLabel` (`boolean`, default `false`): what it changes; the attribute `show-label`, which the component writes back
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back

### `bx-spinner`: parts

- [x] part `container`: The ring and the label together.
- [x] part `label`: The text label. Visually hidden unless `show-label` is set, and visible under reduced motion.
- [x] part `ring`: The turning ring.

### `bx-spinner`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-spinner--lg`
- [x] modifier `.bx-spinner--sm`
- [x] modifier `.bx-spinner__label--hidden`
- [x] the classes of its parts: `__label`, `__label--hidden`, `__ring`
