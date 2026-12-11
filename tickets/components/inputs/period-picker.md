# period-picker

- Kind: component of the group inputs
- Element: `src/components/inputs/period-picker`
- Spec file: `src/components/inputs/period-picker/period-picker.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/period-picker/period-picker.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-period-picker`
- [x] Renders `bx-period-picker` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-period-picker`: settings

- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `end` (`string`, default `''`): what it changes; the attribute `end`, which the component writes back
- [x] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [x] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [x] `hideStatement` (`boolean`, default `false`): what it changes; the attribute `hide-statement`, which the component writes back
- [x] `hint` (`string`, default `spaced('The', values.brand.adjective, 'fiscal year starts', `${values.fiscal.startMonth} 1.`)`): what it changes; the attribute `hint`
- [x] `label` (`string`, default `'Period'`): what it changes; the attribute `label`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [x] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [x] `preset` (`string`, default `'last-30-days'`): what it changes; the attribute `preset`, which the component writes back
- [ ] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [x] `start` (`string`, default `''`): what it changes; the attribute `start`, which the component writes back
- [ ] `timeZone` (`string`, default `''`): what it changes; the attribute `time-zone`
- [x] `today` (`string`, default `''`): what it changes; the attribute `today`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-period-picker`: events

- [ ] `bx-period-change` (detail `{ start: string; end: string; label: string; preset: string; }`): When a new period applies. `detail` is `{ start, end, label, preset }`, where `start` and `end` are ISO dates and `label` is the period in words, such as "October 1, 2026 to October 30, 2026 (this month)".
- [ ] `bx-period-invalid` (detail `{ errors: { field: string; message: string; }[]; }`): When the user chooses "Apply period" and the custom range has a problem. `detail.errors` lists `{ field, message }`.

### `bx-period-picker`: parts

- [x] part `apply`: The "Apply period" button.
- [x] part `controls`: The panel that holds the select and the custom range.
- [x] part `field`: The form field around the label, hint, controls, and statement.
- [x] part `range`: The custom date range picker.
- [x] part `select`: The native select.
- [x] part `statement`: The period in words.

### `bx-period-picker`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__controls`, `__custom`, `__heading`, `__select`, `__statement`
