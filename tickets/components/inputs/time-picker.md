# time-picker

- Kind: component of the group inputs
- Element: `src/components/inputs/time-picker`
- Spec file: `src/components/inputs/time-picker/time-picker.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/time-picker/time-picker.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-time-picker`
- [x] Renders `bx-time-picker` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-time-picker`: settings

- [ ] `debounce` (`number`, default `250`): what it changes; the attribute `debounce`
- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `filter` (`((query: string) => ComboResults | Promise<ComboResults>) | null`, default `null`): what it changes
- [ ] `filterErrorText` (`string`, default `'Results could not be loaded. Try again.'`): what it changes; the attribute `filter-error-text`
- [x] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [x] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `loadingText` (`string`, default `'Loading results'`): what it changes; the attribute `loading-text`
- [x] `max` (`string`, default `'23:59'`): what it changes; the attribute `max`
- [x] `min` (`string`, default `'00:00'`): what it changes; the attribute `min`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [ ] `noResultsText` (`string`, default `'No results found'`): what it changes; the attribute `no-results-text`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [ ] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `options` (`ComboEntry[]`, default `[]`): what it changes
- [x] `placeholder` (`string`, default `''`): what it changes; the attribute `placeholder`
- [x] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `step` (`number`, default `30`): what it changes; the attribute `step`
- [x] `value` (`string`, default `''`): what it changes; the attribute `value`
- [ ] `valueLabel` (`string`, default `''`): what it changes; the attribute `value-label`
- [x] `zone` (`string`, default `''`): what it changes; the attribute `zone`
- [x] `zoneName` (`string`, default `''`): what it changes; the attribute `zone-name`

### `bx-time-picker`: events

- [ ] `bx-filter-error` (detail `{ text: string; error: unknown; }`): When the `filter` function fails. `detail.text` is the failure message and `detail.error` is the error.

### `bx-time-picker`: parts

- [x] part `control`: The box that holds the input and the button.
- [x] part `field`: The form field around the label, hint, error, and input.
- [x] part `input`: The native text input.
- [x] part `listbox`: The list of times.
- [x] part `option`: One time.
- [x] part `popup`: The popup that holds the list.
- [x] part `toggle`: The button that shows the list of times.
- [x] part `zone`: The time zone shown in the field, when `zone` is set.

### `bx-time-picker`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__icon`, `__input`, `__zone`
