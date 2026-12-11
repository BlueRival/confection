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

- [x] `detail` (`string`, default `''`): what it changes; the attribute `detail`
- [x] `level` (`string`, default `'medium'`): what it changes; the attribute `level`, which the component writes back

### `bx-confidence-indicator`: parts

- [x] part `base`: The indicator.
- [x] part `detail`: The basis of the estimate, when `detail` is set.
- [x] part `label`: The level in words, such as "High confidence".
- [x] part `segment`: One segment.
- [x] part `segments`: The group of 3 segments, hidden from assistive technology.

### `bx-confidence-indicator`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-confidence-indicator--high`
- [x] modifier `.bx-confidence-indicator--low`
- [x] modifier `.bx-confidence-indicator--medium`
- [x] the classes of its parts: `__detail`, `__label`, `__segment`, `__segments`
