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

- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `max` (`number`, default `100`): what it changes; the attribute `max`
- [ ] `min` (`number`, default `0`): what it changes; the attribute `min`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `value` (`null | number | undefined`): what it changes; the attribute `value`
- [ ] `valueText` (`string`, default `''`): what it changes; the attribute `value-text`
- [ ] `variant` (`string`, default `'default'`): what it changes; the attribute `variant`, which the component writes back

### `bx-progress-bar`: parts

- [ ] part `container`: The label, value text, and bar together.
- [ ] part `fill`: The filled part of the track.
- [ ] part `label`: The label above the bar.
- [ ] part `track`: The bar track. It carries the progressbar role.
- [ ] part `value-text`: The value text above the bar.

### `bx-progress-bar`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-progress-bar--error`
- [ ] modifier `.bx-progress-bar--indeterminate`
- [ ] modifier `.bx-progress-bar--sm`
- [ ] modifier `.bx-progress-bar--success`
- [ ] the classes of its parts: `__fill`, `__header`, `__label`, `__track`, `__value-icon`, `__value-text`
