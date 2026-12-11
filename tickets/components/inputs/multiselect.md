# multiselect

- Kind: component of the group inputs
- Element: `src/components/inputs/multiselect`
- Spec file: `src/components/inputs/multiselect/multiselect.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/multiselect/multiselect.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-multiselect`
- [x] Renders `bx-multiselect` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-multiselect`: settings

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
- [x] `noun` (`string`, default `''`): what it changes; the attribute `noun`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `options` (`ComboEntry[]`, default `[]`): what it changes
- [x] `placeholder` (`string`, default `''`): what it changes; the attribute `placeholder`
- [x] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [x] `value` (`string`, default `''`): what it changes; the attribute `value`
- [ ] `valueLabel` (`string`, default `''`): what it changes; the attribute `value-label`
- [ ] `values` (`string[]`, default `[]`): what it changes

### `bx-multiselect`: events

- [ ] `bx-filter-error` (detail `{ text: string; error: unknown; }`): When the `filter` function fails. `detail.text` is the failure message and `detail.error` is the error.

### `bx-multiselect`: parts

- [x] part `control`: The box that holds the tags, the input, and the button.
- [x] part `count`: The visible count of chosen options.
- [x] part `field`: The form field around the label, hint, error, and input.
- [x] part `group`: The heading of a group of options.
- [x] part `input`: The native text input.
- [x] part `listbox`: The list of options.
- [ ] part `message`: The loading and no-results message.
- [x] part `option`: One option.
- [x] part `popup`: The popup that holds the list and its message.
- [x] part `tag`: One chosen option.
- [x] part `tag-remove`: The button that removes a tag.
- [x] part `tags`: The list of tags.
- [x] part `toggle`: The button that shows the whole list.

### `bx-multiselect`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-multiselect__field--disabled`
- [x] modifier `.bx-multiselect__field--error`
- [x] the classes of its parts: `__count`, `__field`, `__field--disabled`, `__field--error`, `__input`, `__remove`, `__remove-icon`, `__tag`, `__tag-label`, `__tags`
