# password-input

- Kind: component of the group inputs
- Element: `src/components/inputs/password-input`
- Spec file: `src/components/inputs/password-input/password-input.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/password-input/password-input.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-password-input`
- [x] Renders `bx-password-input` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-password-input`: settings

- [ ] `autocomplete` (`string | undefined`, default `'current-password'`): what it changes; the attribute `autocomplete`
- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [ ] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `maxlength` (`number | undefined`): what it changes; the attribute `maxlength`
- [ ] `minlength` (`number | undefined`): what it changes; the attribute `minlength`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `shown` (`boolean`, default `false`): what it changes; the attribute `shown`, which the component writes back
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-password-input`: parts

- [ ] part `field`: The form field around the label, hint, error, and input.
- [ ] part `group`: The row that holds the input and the Show button.
- [ ] part `input`: The native input.
- [ ] part `toggle`: The Show or Hide button.

### `bx-password-input`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__input`, `__toggle`
