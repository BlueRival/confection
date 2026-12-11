# period-selection

- Kind: component of the group inputs
- Element: `src/components/inputs/period-selection`
- Spec file: `src/components/inputs/period-selection/period-selection.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/period-selection/period-selection.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-period-selection`
- [x] Renders `bx-period-selection` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-period-selection`: settings

- [ ] `from` (`string`, default `''`): what it changes; the attribute `from`
- [x] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `label` (`string`, default `'Reporting period'`): what it changes; the attribute `label`
- [ ] `period` (`string`, default `'last30'`): what it changes; the attribute `period`, which the component writes back
- [ ] `presets` (`PeriodPreset[]`, default `[ { value: 'last7', label: 'Last 7 days' }, { value: 'last30', label: 'Last 30 days' }, { value: 'month', label: 'This month' }, { value: 'last-month', label: 'Last month' }, { value: 'fiscal', label: 'This fiscal year' }, { value: 'custom', label: 'Custom range' }, ]`): what it changes
- [ ] `timeZone` (`string`, default `''`): what it changes; the attribute `time-zone`
- [ ] `to` (`string`, default `''`): what it changes; the attribute `to`
- [x] `today` (`string`, default `''`): what it changes; the attribute `today`

### `bx-period-selection`: events

- [ ] `bx-period-change` (detail `{ start: string; end: string; label: string; period: string; }`): When the shown period changes, and once when the element first shows a period. Detail: `{ start, end, label, period }`. `start` and `end` are ISO dates, `label` is the period in words, and `period` is the preset or `custom`.

### `bx-period-selection`: slots

- [x] the default slot: The data under the controls: the numbers, chart, or table that the period controls.

### `bx-period-selection`: parts

- [x] part `apply`: The Apply period button.
- [x] part `base`: The outer container.
- [x] part `controls`: The panel that holds the select, the date fields, and the button.
- [x] part `data`: The region that holds the data.
- [ ] part `error-summary`: The summary of the problems in a custom range.
- [x] part `range-fields`: The From and To fields and the Apply period button.
- [x] part `select`: The period select.
- [x] part `statement`: The period in words, as a heading.
- [x] part `status`: The live region that announces the new period.

### `bx-period-selection`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-period-selection__field--select`
- [x] the classes of its parts: `__actions`, `__controls`, `__data`, `__detail`, `__field`, `__field--select`, `__range`, `__statement`
