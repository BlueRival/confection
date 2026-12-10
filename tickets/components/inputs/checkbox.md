# checkbox

- Kind: component of the group inputs
- Element: `src/components/inputs/checkbox`
- Spec file: `src/components/inputs/checkbox/checkbox.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/checkbox/checkbox.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-checkbox`
- [x] Renders `bx-checkbox` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-checkbox`: settings

- [ ] `checked` (`boolean`, default `false`): what it changes; the attribute `checked`, which the component writes back
- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [ ] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [ ] `indeterminate` (`boolean`, default `false`): what it changes; the attribute `indeterminate`, which the component writes back
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `value` (`string`, default `'on'`): what it changes; the attribute `value`

### `bx-checkbox`: parts

- [ ] part `box`: The drawn box.
- [ ] part `field`: The form field around the error and the checkbox row.
- [ ] part `hint`: The hint under the label.
- [ ] part `input`: The native checkbox.
- [ ] part `label`: The label.
- [ ] part `row`: The row that holds the box, the label, and the hint.

### `bx-checkbox`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-checkbox__icon--check`
- [ ] modifier `.bx-checkbox__icon--minus`
- [ ] the classes of its parts: `__box`, `__hint`, `__icon`, `__icon--check`, `__icon--minus`, `__input`, `__label`, `__optional`
- [ ] the states it styles by attribute: `aria-invalid`
