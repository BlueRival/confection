# date-range-picker

- Kind: component of the group inputs
- Element: `src/components/inputs/date-range-picker`
- Spec file: `src/components/inputs/date-range-picker/date-range-picker.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/date-range-picker/date-range-picker.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-date-range-picker`
- [x] Renders `bx-date-range-picker` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-date-range-picker`: settings

- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `end` (`string`, default `''`): what it changes; the attribute `end`, which the component writes back
- [x] `endLabel` (`string`, default `'End date'`): what it changes; the attribute `end-label`
- [ ] `endName` (`string`, default `''`): what it changes; the attribute `end-name`
- [x] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [x] `example` (`string`, default `'07/01/2026'`): what it changes; the attribute `example`
- [x] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [x] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [ ] `isDateDisabled` (`((iso: string) => boolean) | null`, default `null`): what it changes
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `max` (`string`, default `''`): what it changes; the attribute `max`
- [ ] `maxDays` (`number`, default `0`): what it changes; the attribute `max-days`
- [ ] `maxMessage` (`string`, default `''`): what it changes; the attribute `max-message`
- [ ] `min` (`string`, default `''`): what it changes; the attribute `min`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [x] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [x] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [x] `start` (`string`, default `''`): what it changes; the attribute `start`, which the component writes back
- [x] `startLabel` (`string`, default `'Start date'`): what it changes; the attribute `start-label`
- [ ] `startName` (`string`, default `''`): what it changes; the attribute `start-name`
- [ ] `timeZone` (`string`, default `''`): what it changes; the attribute `time-zone`
- [ ] `today` (`string`, default `''`): what it changes; the attribute `today`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-date-range-picker`: methods

- [ ] `close(options?: { restoreFocus?: boolean; }) => Promise<void>`: Closes the calendar. With `restoreFocus`, focus returns to the button that opened it.
- [ ] `getProblems() => Promise<{ start: string; end: string; }>`: The problem of the start field and of the end field as text, each empty when the field has none. It shows nothing and moves no focus.
- [ ] `show(which?: RangeEnd) => Promise<void>`: Opens the calendar from the Start or the End field and moves focus into it.
- [ ] `validate(options?: { focus?: boolean; }) => Promise<boolean>`: Shows the problems now, and moves focus to the first field with one. Returns true when the range is acceptable.

### `bx-date-range-picker`: parts

- [x] part `button`: A button that opens the calendar.
- [x] part `calendar`: The calendar.
- [x] part `end`: The End field with its label and error.
- [x] part `fields`: The row of the Start and End fields.
- [x] part `group`: The fieldset.
- [x] part `input`: A native text input.
- [ ] part `legend`: The legend, from the `label` property.
- [x] part `popup`: The popup that holds the calendar.
- [x] part `start`: The Start field with its label and error.

### `bx-date-range-picker`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__body`, `__fields`, `__item`, `__status`, `__wrap`
