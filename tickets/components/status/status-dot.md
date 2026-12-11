# status-dot

- Kind: component of the group status
- Element: `src/components/status/status-dot`
- Spec file: `src/components/status/status-dot/status-dot.spec.ts`
- Run: `npm run test:elements -- src/components/status/status-dot/status-dot.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-status-dot`
- [x] Renders `bx-status-dot` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-status-dot`: settings

- [x] `detail` (`string`, default `''`): what it changes; the attribute `detail`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `tone` (`string`, default `'neutral'`): what it changes; the attribute `tone`, which the component writes back

### `bx-status-dot`: parts

- [x] part `base`: The inline element that holds the dot, the label, and the detail.
- [x] part `detail`: The cause or the time, when `detail` is set.
- [x] part `label`: The state word.

### `bx-status-dot`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-status-dot--error`
- [ ] modifier `.bx-status-dot--info`
- [x] modifier `.bx-status-dot--success`
- [x] modifier `.bx-status-dot--warning`
- [x] the classes of its parts: `__detail`, `__label`
