# slider

- Kind: component of the group inputs
- Element: `src/components/inputs/slider`
- Spec file: `src/components/inputs/slider/slider.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/slider/slider.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-slider`
- [x] Renders `bx-slider` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-slider`: settings

- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [x] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [x] `hideScale` (`boolean`, default `false`): what it changes; the attribute `hide-scale`
- [x] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `max` (`number`, default `100`): what it changes; the attribute `max`
- [x] `min` (`number`, default `0`): what it changes; the attribute `min`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [x] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [x] `showInput` (`boolean`, default `false`): what it changes; the attribute `show-input`, which the component writes back
- [x] `step` (`number`, default `1`): what it changes; the attribute `step`
- [x] `unit` (`string`, default `''`): what it changes; the attribute `unit`
- [x] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-slider`: parts

- [x] part `field`: The group around the label, value, hint, error, and control.
- [x] part `input`: The native range input.
- [x] part `number`: The number field, when `show-input` is set.
- [x] part `scale`: The lowest and highest values under the track.
- [x] part `track`: The box that holds the rail and the native range input.
- [x] part `value`: The chosen value, shown beside the label.

### `bx-slider`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-slider--error`
- [x] modifier `.bx-slider__fill--disabled`
- [x] modifier `.bx-slider__rail--disabled`
- [ ] the classes of its parts: `__control`, `__fill`, `__fill--disabled`, `__header`, `__input`, `__number`, `__number-wrapper`, `__rail`, `__rail--disabled`, `__row`, `__scale`, `__track`, `__value`
- [ ] the states it styles by attribute: `aria-invalid`
