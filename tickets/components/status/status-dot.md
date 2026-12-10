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

- [ ] `detail` (`string`, default `''`): what it changes; the attribute `detail`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `tone` (`string`, default `'neutral'`): what it changes; the attribute `tone`, which the component writes back

### `bx-status-dot`: parts

- [ ] part `base`: The inline element that holds the dot, the label, and the detail.
- [ ] part `detail`: The cause or the time, when `detail` is set.
- [ ] part `label`: The state word.

### `bx-status-dot`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-status-dot--error`
- [ ] modifier `.bx-status-dot--info`
- [ ] modifier `.bx-status-dot--success`
- [ ] modifier `.bx-status-dot--warning`
- [ ] the classes of its parts: `__detail`, `__label`
