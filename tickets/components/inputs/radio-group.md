# radio-group

- Kind: component of the group inputs
- Element: `src/components/inputs/radio-group`
- Spec file: `src/components/inputs/radio-group/radio-group.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/radio-group/radio-group.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-radio-group`
- [x] Renders `bx-radio-group` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-radio-group`: settings

- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [x] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [x] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [x] `inline` (`boolean`, default `false`): what it changes; the attribute `inline`, which the component writes back
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `options` (`RadioOption[]`, default `[]`): what it changes
- [x] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-radio-group`: parts

- [x] part `circle`: A drawn circle.
- [x] part `group`: The fieldset.
- [x] part `hint`: An option hint.
- [x] part `input`: A native radio button.
- [x] part `label`: An option label.
- [ ] part `legend`: The legend, from the `label` property.
- [x] part `option`: One option row.
- [x] part `options`: The list of options.

### `bx-radio-group`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-radio-group--error`
- [x] modifier `.bx-radio-group__options--inline`
- [x] the classes of its parts: `__body`, `__circle`, `__hint`, `__input`, `__label`, `__option`, `__options`, `__options--inline`
