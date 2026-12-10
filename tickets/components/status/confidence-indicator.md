# confidence-indicator

- Kind: component of the group status
- Element: `src/components/status/confidence-indicator`
- Spec file: `src/components/status/confidence-indicator/confidence-indicator.spec.ts`
- Run: `npm run test:elements -- src/components/status/confidence-indicator/confidence-indicator.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-confidence-indicator`
- [x] Renders `bx-confidence-indicator` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-confidence-indicator`: settings

- [ ] `detail` (`string`, default `''`): what it changes; the attribute `detail`
- [ ] `level` (`string`, default `'medium'`): what it changes; the attribute `level`, which the component writes back

### `bx-confidence-indicator`: parts

- [ ] part `base`: The indicator.
- [ ] part `detail`: The basis of the estimate, when `detail` is set.
- [ ] part `label`: The level in words, such as "High confidence".
- [ ] part `segment`: One segment.
- [ ] part `segments`: The group of 3 segments, hidden from assistive technology.

### `bx-confidence-indicator`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-confidence-indicator--high`
- [ ] modifier `.bx-confidence-indicator--low`
- [ ] modifier `.bx-confidence-indicator--medium`
- [ ] the classes of its parts: `__detail`, `__label`, `__segment`, `__segments`
