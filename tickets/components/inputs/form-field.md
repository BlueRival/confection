# form-field

- Kind: component of the group inputs
- Element: `src/components/inputs/form-field`
- Spec file: `src/components/inputs/form-field/form-field.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/form-field/form-field.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-form-field`
- [x] Renders `bx-form-field` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-form-field`: settings

- [ ] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `group` (`boolean`, default `false`): what it changes; the attribute `group`, which the component writes back
- [ ] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back

### `bx-form-field`: slots

- [ ] the default slot: The control: a native input, select, or textarea. With `group`, the set of controls.

### `bx-form-field`: parts

- [ ] part `base`: The field.
- [ ] part `control`: The wrapper of the controls of a group.
- [ ] part `error`: The error message.
- [ ] part `hint`: The help the user needs before answering.
- [ ] part `label`: The label, or the question of a group.
- [ ] part `optional`: The "(optional)" mark.

### `bx-form-field`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-form-field--error`
- [ ] the classes of its parts: `__control`, `__hint`, `__label`, `__optional`
