# calendar

- Kind: component of the group inputs
- Element: `src/components/inputs/calendar`
- Spec file: `src/components/inputs/calendar/calendar.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/calendar/calendar.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-calendar`
- [x] Renders `bx-calendar` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-calendar`: settings

- [ ] `end` (`string`, default `''`): what it changes; the attribute `end`, which the component writes back
- [ ] `isDateDisabled` (`((iso: string) => boolean) | null`, default `null`): what it changes
- [ ] `max` (`string`, default `''`): what it changes; the attribute `max`
- [ ] `min` (`string`, default `''`): what it changes; the attribute `min`
- [ ] `months` (`number`, default `1`): what it changes; the attribute `months`, which the component writes back
- [ ] `plain` (`boolean`, default `false`): what it changes; the attribute `plain`, which the component writes back
- [ ] `range` (`boolean`, default `false`): what it changes; the attribute `range`, which the component writes back
- [ ] `start` (`string`, default `''`): what it changes; the attribute `start`, which the component writes back
- [ ] `timeZone` (`string`, default `''`): what it changes; the attribute `time-zone`
- [ ] `today` (`string`, default `''`): what it changes; the attribute `today`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`, which the component writes back
- [ ] `view` (`string`, default `''`): what it changes; the attribute `view`

### `bx-calendar`: events

- [ ] `bx-select` (detail `CalendarSelectDetail`): When the user chooses a date. `detail.value` in single mode. `detail.start` and `detail.end` in range mode, where `end` is empty after the first click of a range.

### `bx-calendar`: methods

- [ ] `focusDate() => Promise<void>`: Moves keyboard focus into the grid, onto the date in the Tab order.
- [ ] `reveal(date?: string) => Promise<void>`: Shows the month of a date and makes it the date in the Tab order, without moving focus.

### `bx-calendar`: parts

- [ ] part `calendar`: The surface around the months.
- [ ] part `day`: One date cell.
- [ ] part `grid`: The table of days.
- [ ] part `header`: The month heading row.
- [ ] part `month`: One month with its heading and grid.
- [ ] part `nav-button`: The previous month and next month buttons.
- [ ] part `title`: The month and year.
- [ ] part `weekday`: A weekday column heading.

### `bx-calendar`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-calendar--plain`
- [ ] modifier `.bx-calendar__cell--empty`
- [ ] modifier `.bx-calendar__cell--inside`
- [ ] modifier `.bx-calendar__cell--preview`
- [ ] modifier `.bx-calendar__cell--range-end`
- [ ] modifier `.bx-calendar__cell--range-start`
- [ ] modifier `.bx-calendar__cell--today`
- [ ] the classes of its parts: `__cell`, `__cell--empty`, `__cell--inside`, `__cell--preview`, `__cell--range-end`, `__cell--range-start`, `__cell--today`, `__day`, `__grid`, `__header`, `__month`, `__months`, `__nav`, `__nav-icon`, `__title`, `__weekday`
- [ ] the states it styles by attribute: `aria-disabled`, `aria-selected`
