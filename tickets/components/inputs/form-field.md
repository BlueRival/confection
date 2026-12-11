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

- [x] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [x] `group` (`boolean`, default `false`): what it changes; the attribute `group`, which the component writes back
- [x] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back

### `bx-form-field`: slots

- [x] the default slot: The control: a native input, select, or textarea. With `group`, the set of controls.

### `bx-form-field`: parts

- [x] part `base`: The field.
- [x] part `control`: The wrapper of the controls of a group.
- [x] part `error`: The error message.
- [x] part `hint`: The help the user needs before answering.
- [x] part `label`: The label, or the question of a group.
- [x] part `optional`: The "(optional)" mark.

### `bx-form-field`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-form-field--error`
- [x] the classes of its parts: `__control`, `__hint`, `__label`, `__optional`
