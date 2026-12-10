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

- [ ] `autocomplete` (`string`, default `''`): what it changes; the attribute `autocomplete`
- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [ ] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `max` (`string`, default `''`): what it changes; the attribute `max`
- [ ] `min` (`string`, default `''`): what it changes; the attribute `min`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-date-input`: parts

- [ ] part `day`: The day field and its label.
- [ ] part `fields`: The row of 3 fields.
- [ ] part `group`: The fieldset.
- [ ] part `input`: A native input.
- [ ] part `legend`: The legend, from the `label` property.
- [ ] part `month`: The month field and its label.
- [ ] part `year`: The year field and its label.

### `bx-date-input`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-date-input__item--day`
- [ ] modifier `.bx-date-input__item--month`
- [ ] modifier `.bx-date-input__item--year`
- [ ] the classes of its parts: `__body`, `__fields`, `__input`, `__item`, `__item--day`, `__item--month`, `__item--year`, `__label`
