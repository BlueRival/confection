# meter-bar

- Kind: component of the group data-display
- Element: `src/components/data-display/meter-bar`
- Spec file: `src/components/data-display/meter-bar/meter-bar.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/meter-bar/meter-bar.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-meter-bar`
- [x] Renders `bx-meter-bar` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-meter-bar`: settings

- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `percent` (`number`, default `0`): what it changes; the attribute `percent`
- [ ] `size` (`string`, default `'medium'`): what it changes; the attribute `size`, which the component writes back
- [ ] `state` (`string`, default `'normal'`): what it changes; the attribute `state`, which the component writes back
- [ ] `status` (`string`, default `''`): what it changes; the attribute `status`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-meter-bar`: parts

- [ ] part `base`: The meter.
- [ ] part `fill`: The used part.
- [ ] part `header`: The row that holds the label and the value.
- [ ] part `label`: What is measured.
- [ ] part `status`: The line that names the state. Drawn for a warning or an error.
- [ ] part `track`: The full limit.
- [ ] part `value`: The figures in words.

### `bx-meter-bar`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-meter-bar--error`
- [ ] modifier `.bx-meter-bar--sm`
- [ ] modifier `.bx-meter-bar--warning`
- [ ] the classes of its parts: `__fill`, `__header`, `__label`, `__status`, `__track`, `__value`
