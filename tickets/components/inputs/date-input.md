# date-input

- Kind: component of the group inputs
- Element: `src/components/inputs/date-input`
- Spec file: `src/components/inputs/date-input/date-input.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/date-input/date-input.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-date-input`
- [x] Renders `bx-date-input` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-date-input`: settings

- [x] `autocomplete` (`string`, default `''`): what it changes; the attribute `autocomplete`
- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [x] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [x] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `max` (`string`, default `''`): what it changes; the attribute `max`
- [ ] `min` (`string`, default `''`): what it changes; the attribute `min`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [x] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-date-input`: parts

- [x] part `day`: The day field and its label.
- [x] part `fields`: The row of 3 fields.
- [x] part `group`: The fieldset.
- [x] part `input`: A native input.
- [ ] part `legend`: The legend, from the `label` property.
- [x] part `month`: The month field and its label.
- [x] part `year`: The year field and its label.

### `bx-date-input`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-date-input__item--day`
- [x] modifier `.bx-date-input__item--month`
- [x] modifier `.bx-date-input__item--year`
- [x] the classes of its parts: `__body`, `__fields`, `__input`, `__item`, `__item--day`, `__item--month`, `__item--year`, `__label`
