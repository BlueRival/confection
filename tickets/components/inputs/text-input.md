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

- [x] `autocomplete` (`string | undefined`): what it changes; the attribute `autocomplete`
- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [x] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [x] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [x] `inputmode` (`string | undefined`): what it changes; the attribute `inputmode`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `maxlength` (`number | undefined`): what it changes; the attribute `maxlength`
- [x] `minlength` (`number | undefined`): what it changes; the attribute `minlength`
- [x] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [x] `pattern` (`string | undefined`): what it changes; the attribute `pattern`
- [x] `placeholder` (`string | undefined`): what it changes; the attribute `placeholder`
- [x] `prefixText` (`string | undefined`): what it changes; the attribute `prefix-text`
- [x] `readonly` (`boolean`, default `false`): what it changes; the attribute `readonly`, which the component writes back
- [x] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`
- [x] `spellcheck` (`string | undefined`): what it changes; the attribute `spellcheck`
- [x] `suffixText` (`string | undefined`): what it changes; the attribute `suffix-text`
- [x] `type` (`string`, default `'text'`): what it changes; the attribute `type`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`
- [x] `width` (`string | undefined`): what it changes; the attribute `width`

### `bx-text-input`: parts

- [x] part `field`: The form field around the label, hint, error, and input.
- [x] part `input`: The native input.

### `bx-text-input`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-text-input--has-prefix`
- [x] modifier `.bx-text-input--has-suffix`
- [x] modifier `.bx-text-input--sm`
- [x] modifier `.bx-text-input--width-10`
- [ ] modifier `.bx-text-input--width-20`
- [ ] modifier `.bx-text-input--width-5`
- [x] the classes of its parts: `__prefix`, `__suffix`, `__wrapper`
- [ ] the states it styles by attribute: `aria-invalid`
