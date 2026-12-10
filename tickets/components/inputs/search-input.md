# search-input

- Kind: component of the group inputs
- Element: `src/components/inputs/search-input`
- Spec file: `src/components/inputs/search-input/search-input.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/search-input/search-input.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-search-input`
- [x] Renders `bx-search-input` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-search-input`: settings

- [ ] `autocomplete` (`string | undefined`): what it changes; the attribute `autocomplete`
- [ ] `clearLabel` (`string`, default `'Clear search'`): what it changes; the attribute `clear-label`
- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [ ] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `placeholder` (`string | undefined`): what it changes; the attribute `placeholder`
- [ ] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-search-input`: events

- [ ] `bx-clear` (detail `void`): When the user clears the field with the clear button or Escape.
- [ ] `bx-search` (detail `{ value: string; }`): When the user presses Enter. The detail is `{ value }`. Cancel it to stop the form submitting.

### `bx-search-input`: parts

- [ ] part `clear`: The clear button.
- [ ] part `field`: The form field around the label, hint, error, and search box.
- [ ] part `icon`: The search icon.
- [ ] part `input`: The native input.
- [ ] part `search`: The box that holds the icon, the input, and the clear button.

### `bx-search-input`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__clear`, `__icon`, `__input`
