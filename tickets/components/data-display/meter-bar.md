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

- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `percent` (`number`, default `0`): what it changes; the attribute `percent`
- [ ] `size` (`string`, default `'medium'`): what it changes; the attribute `size`, which the component writes back
- [ ] `state` (`string`, default `'normal'`): what it changes; the attribute `state`, which the component writes back
- [ ] `status` (`string`, default `''`): what it changes; the attribute `status`
- [x] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-meter-bar`: parts

- [x] part `base`: The meter.
- [x] part `fill`: The used part.
- [x] part `header`: The row that holds the label and the value.
- [x] part `label`: What is measured.
- [x] part `status`: The line that names the state. Drawn for a warning or an error.
- [x] part `track`: The full limit.
- [x] part `value`: The figures in words.

### `bx-meter-bar`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-meter-bar--error`
- [x] modifier `.bx-meter-bar--sm`
- [x] modifier `.bx-meter-bar--warning`
- [x] the classes of its parts: `__fill`, `__header`, `__label`, `__status`, `__track`, `__value`
