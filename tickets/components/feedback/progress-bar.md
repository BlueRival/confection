# progress-bar

- Kind: component of the group feedback
- Element: `src/components/feedback/progress-bar`
- Spec file: `src/components/feedback/progress-bar/progress-bar.spec.ts`
- Run: `npm run test:elements -- src/components/feedback/progress-bar/progress-bar.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-progress-bar`
- [x] Renders `bx-progress-bar` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-progress-bar`: settings

- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `max` (`number`, default `100`): what it changes; the attribute `max`
- [x] `min` (`number`, default `0`): what it changes; the attribute `min`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `value` (`null | number | undefined`): what it changes; the attribute `value`
- [x] `valueText` (`string`, default `''`): what it changes; the attribute `value-text`
- [ ] `variant` (`string`, default `'default'`): what it changes; the attribute `variant`, which the component writes back

### `bx-progress-bar`: parts

- [x] part `container`: The label, value text, and bar together.
- [x] part `fill`: The filled part of the track.
- [x] part `label`: The label above the bar.
- [x] part `track`: The bar track. It carries the progressbar role.
- [x] part `value-text`: The value text above the bar.

### `bx-progress-bar`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-progress-bar--error`
- [x] modifier `.bx-progress-bar--indeterminate`
- [x] modifier `.bx-progress-bar--sm`
- [x] modifier `.bx-progress-bar--success`
- [x] the classes of its parts: `__fill`, `__header`, `__label`, `__track`, `__value-icon`, `__value-text`
