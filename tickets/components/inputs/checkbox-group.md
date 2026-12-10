# checkbox-group

- Kind: component of the group inputs
- Element: `src/components/inputs/checkbox-group`
- Spec file: `src/components/inputs/checkbox-group/checkbox-group.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/checkbox-group/checkbox-group.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-checkbox-group`
- [x] Renders `bx-checkbox-group` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-checkbox-group`: settings

- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [ ] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [ ] `inline` (`boolean`, default `false`): what it changes; the attribute `inline`, which the component writes back
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `options` (`CheckboxGroupOption[]`, default `[]`): what it changes
- [ ] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `selectAll` (`boolean`, default `false`): what it changes; the attribute `select-all`, which the component writes back
- [ ] `selectAllLabel` (`string`, default `'Select all'`): what it changes; the attribute `select-all-label`
- [ ] `value` (`string[]`, default `[]`): what it changes; the attribute `value`

### `bx-checkbox-group`: parts

- [ ] part `box`: A drawn box.
- [ ] part `group`: The fieldset.
- [ ] part `hint`: An option hint.
- [ ] part `input`: A native checkbox.
- [ ] part `label`: An option label.
- [ ] part `legend`: The legend, from the `label` property.
- [ ] part `option`: One option row.
- [ ] part `options`: The list of options.
- [ ] part `select-all`: The row that holds the select all option.

### `bx-checkbox-group`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-checkbox-group--error`
- [ ] modifier `.bx-checkbox-group__options--inline`
- [ ] the classes of its parts: `__body`, `__options`, `__options--inline`, `__select-all`
