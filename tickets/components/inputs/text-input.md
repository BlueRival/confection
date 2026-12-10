# text-input

- Kind: component of the group inputs
- Element: `src/components/inputs/text-input`
- Spec file: `src/components/inputs/text-input/text-input.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/text-input/text-input.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-text-input`
- [x] Renders `bx-text-input` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-text-input`: settings

- [ ] `autocomplete` (`string | undefined`): what it changes; the attribute `autocomplete`
- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [ ] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [ ] `inputmode` (`string | undefined`): what it changes; the attribute `inputmode`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `maxlength` (`number | undefined`): what it changes; the attribute `maxlength`
- [ ] `minlength` (`number | undefined`): what it changes; the attribute `minlength`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `pattern` (`string | undefined`): what it changes; the attribute `pattern`
- [ ] `placeholder` (`string | undefined`): what it changes; the attribute `placeholder`
- [ ] `prefix` (`string | undefined`): what it changes; the attribute `prefix`
- [ ] `readonly` (`boolean`, default `false`): what it changes; the attribute `readonly`, which the component writes back
- [ ] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`
- [ ] `spellcheck` (`string | undefined`): what it changes; the attribute `spellcheck`
- [ ] `suffix` (`string | undefined`): what it changes; the attribute `suffix`
- [ ] `type` (`string`, default `'text'`): what it changes; the attribute `type`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`
- [ ] `width` (`string | undefined`): what it changes; the attribute `width`

### `bx-text-input`: parts

- [ ] part `field`: The form field around the label, hint, error, and input.
- [ ] part `input`: The native input.

### `bx-text-input`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-text-input--has-prefix`
- [ ] modifier `.bx-text-input--has-suffix`
- [ ] modifier `.bx-text-input--sm`
- [ ] modifier `.bx-text-input--width-10`
- [ ] modifier `.bx-text-input--width-20`
- [ ] modifier `.bx-text-input--width-5`
- [ ] the classes of its parts: `__prefix`, `__suffix`, `__wrapper`
- [ ] the states it styles by attribute: `aria-invalid`
