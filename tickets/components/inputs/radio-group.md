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

- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [ ] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [ ] `inline` (`boolean`, default `false`): what it changes; the attribute `inline`, which the component writes back
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `options` (`RadioOption[]`, default `[]`): what it changes
- [ ] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-radio-group`: parts

- [ ] part `circle`: A drawn circle.
- [ ] part `group`: The fieldset.
- [ ] part `hint`: An option hint.
- [ ] part `input`: A native radio button.
- [ ] part `label`: An option label.
- [ ] part `legend`: The legend, from the `label` property.
- [ ] part `option`: One option row.
- [ ] part `options`: The list of options.

### `bx-radio-group`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-radio-group--error`
- [ ] modifier `.bx-radio-group__options--inline`
- [ ] the classes of its parts: `__body`, `__circle`, `__hint`, `__input`, `__label`, `__option`, `__options`, `__options--inline`
