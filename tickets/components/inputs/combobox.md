# combobox

- Kind: component of the group inputs
- Element: `src/components/inputs/combobox`
- Spec file: `src/components/inputs/combobox/combobox.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/combobox/combobox.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-combobox`
- [x] Renders `bx-combobox` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-combobox`: settings

- [ ] `debounce` (`number`, default `250`): what it changes; the attribute `debounce`
- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `filter` (`((query: string) => ComboResults | Promise<ComboResults>) | null`, default `null`): what it changes
- [ ] `filterErrorText` (`string`, default `'Results could not be loaded. Try again.'`): what it changes; the attribute `filter-error-text`
- [x] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [x] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `loadingText` (`string`, default `'Loading results'`): what it changes; the attribute `loading-text`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [ ] `noResultsText` (`string`, default `'No results found'`): what it changes; the attribute `no-results-text`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `options` (`ComboEntry[]`, default `[]`): what it changes
- [x] `placeholder` (`string`, default `''`): what it changes; the attribute `placeholder`
- [x] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [x] `value` (`string`, default `''`): what it changes; the attribute `value`
- [ ] `valueLabel` (`string`, default `''`): what it changes; the attribute `value-label`

### `bx-combobox`: events

- [ ] `bx-filter-error` (detail `{ text: string; error: unknown; }`): When the `filter` function fails. `detail.text` is the failure message and `detail.error` is the error.

### `bx-combobox`: parts

- [x] part `control`: The box that holds the input and the button.
- [x] part `field`: The form field around the label, hint, error, and input.
- [x] part `group`: The heading of a group of options.
- [x] part `input`: The native text input.
- [x] part `listbox`: The list of options.
- [ ] part `message`: The loading, no-results, and failure message.
- [x] part `option`: One option.
- [x] part `popup`: The popup that holds the list and its message.
- [x] part `toggle`: The button that shows the whole list.

### `bx-combobox`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-combobox--above`
- [x] modifier `.bx-combobox--open`
- [ ] modifier `.bx-combobox__option--active`
- [ ] modifier `.bx-combobox__option--multiple`
- [x] modifier `.bx-combobox__option--selected`
- [ ] the classes of its parts: `__check`, `__checkbox`, `__control`, `__group`, `__input`, `__listbox`, `__mark-icon`, `__message`, `__option`, `__option--active`, `__option--multiple`, `__option--selected`, `__option-hint`, `__option-label`, `__option-text`, `__popup`, `__toggle`, `__toggle-icon`
- [ ] the states it styles by attribute: `aria-disabled`
