# date-picker

- Kind: component of the group inputs
- Element: `src/components/inputs/date-picker`
- Spec file: `src/components/inputs/date-picker/date-picker.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/date-picker/date-picker.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-date-picker`
- [x] Renders `bx-date-picker` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-date-picker`: settings

- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [x] `example` (`string`, default `'07/01/2026'`): what it changes; the attribute `example`
- [x] `fullWidth` (`boolean`, default `false`): what it changes; the attribute `full-width`, which the component writes back
- [x] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [x] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [ ] `isDateDisabled` (`((iso: string) => boolean) | null`, default `null`): what it changes
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `max` (`string`, default `''`): what it changes; the attribute `max`
- [ ] `min` (`string`, default `''`): what it changes; the attribute `min`
- [x] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [x] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [x] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `timeZone` (`string`, default `''`): what it changes; the attribute `time-zone`
- [ ] `today` (`string`, default `''`): what it changes; the attribute `today`
- [x] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-date-picker`: methods

- [ ] `close(options?: { restoreFocus?: boolean; }) => Promise<void>`: Closes the calendar. With `restoreFocus`, focus returns to the button that opened it.
- [ ] `show() => Promise<void>`: Opens the calendar and moves focus into it, unless the field is disabled or the calendar is open.

### `bx-date-picker`: parts

- [x] part `button`: The button that opens the calendar.
- [x] part `calendar`: The calendar.
- [x] part `field`: The form field around the label, hint, error, and input.
- [x] part `input`: The native text input.
- [x] part `popup`: The popup that holds the calendar.

### `bx-date-picker`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-date-picker--above`
- [ ] modifier `.bx-date-picker--end`
- [x] modifier `.bx-date-picker--full-width`
- [x] modifier `.bx-date-picker--open`
- [x] the classes of its parts: `__button`, `__field`, `__footer`, `__icon`, `__input`, `__popup`
- [ ] the states it styles by attribute: `aria-expanded`
