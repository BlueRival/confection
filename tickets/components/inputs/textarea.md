# textarea

- Kind: component of the group inputs
- Element: `src/components/inputs/textarea`
- Spec file: `src/components/inputs/textarea/textarea.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/textarea/textarea.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-textarea`
- [x] Renders `bx-textarea` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-textarea`: settings

- [ ] `autocomplete` (`string | undefined`): what it changes; the attribute `autocomplete`
- [ ] `characterCount` (`boolean`, default `false`): what it changes; the attribute `character-count`, which the component writes back
- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [ ] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `maxlength` (`number | undefined`): what it changes; the attribute `maxlength`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `placeholder` (`string | undefined`): what it changes; the attribute `placeholder`
- [ ] `readonly` (`boolean`, default `false`): what it changes; the attribute `readonly`, which the component writes back
- [ ] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `rows` (`number`, default `5`): what it changes; the attribute `rows`
- [ ] `spellcheck` (`string | undefined`): what it changes; the attribute `spellcheck`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-textarea`: parts

- [ ] part `count`: The visible character count.
- [ ] part `field`: The form field around the label, hint, error, textarea, and count.
- [ ] part `textarea`: The native textarea.

### `bx-textarea`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-textarea__count--over`
- [ ] the classes of its parts: `__count`, `__count--over`
- [ ] the states it styles by attribute: `aria-invalid`
