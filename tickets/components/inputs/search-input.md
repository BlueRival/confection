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

- [x] `autocomplete` (`string | undefined`): what it changes; the attribute `autocomplete`
- [ ] `clearLabel` (`string`, default `'Clear search'`): what it changes; the attribute `clear-label`
- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [x] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [x] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [x] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [x] `placeholder` (`string | undefined`): what it changes; the attribute `placeholder`
- [x] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`
- [x] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-search-input`: events

- [ ] `bx-clear` (detail `void`): When the user clears the field with the clear button or Escape.
- [ ] `bx-search` (detail `{ value: string; }`): When the user presses Enter. The detail is `{ value }`. Cancel it to stop the form submitting.

### `bx-search-input`: parts

- [x] part `clear`: The clear button.
- [x] part `field`: The form field around the label, hint, error, and search box.
- [x] part `icon`: The search icon.
- [x] part `input`: The native input.
- [x] part `search`: The box that holds the icon, the input, and the clear button.

### `bx-search-input`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__clear`, `__icon`, `__input`
