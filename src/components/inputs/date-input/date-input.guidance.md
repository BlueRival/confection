## When to use

- Ask for a date the user knows without looking at a calendar: a date of birth, a renewal date, a hire date, a date on a document.
- Ask for a date far from today, where moving through a calendar month by month is slow.
- Ask for a date on a customer form, where typing is more reliable on every device than a calendar.

## When not to use

- The date is near today and the weekday matters, such as a maintenance window: use `date-picker`.
- The user picks a start and an end date: use `date-range-picker`, or `period-picker` for a reporting period.
- The user enters a time of day: use `time-picker`.
- The user enters a month and year only, such as a card expiry: use 2 `text-input` fields.

## Content rules

1. The legend names the date in sentence case with no colon: "Date of birth", "Last day you worked".
2. The hint gives an example in the order of the fields, with spaces: "For example, 4 27 1984".
3. The labels are "Month", "Day", and "Year".
4. The error states the problem and the fix: "The date must include a month", "Enter a real date, for example 4 27 1984", "Enter a year with 4 digits, for example 1984".
5. Mark the dates that are optional with "(optional)". Do not mark required dates with an asterisk.
6. Set `autocomplete="bday"` for a date of birth, so the browser fills the 3 fields.

## Accessibility

- 1.3.1 Info and relationships: the 3 fields are in a `fieldset` with a `legend`. Each field has its own `label`. The hint and error are joined to the group by `aria-describedby`.
- 1.3.5 Identify input purpose: `autocomplete="bday"` maps to `bday-month`, `bday-day`, and `bday-year`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"` on every field.
- 3.3.2 Labels or instructions: the legend and the example are visible at all times.
- 1.4.11 Non-text contrast: each field border meets 3:1 in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size: each field is at least 40 px tall.
- ARIA pattern: native `fieldset` and `input`. No ARIA role is added.

## Related items

- `form-field`: the legend, hint, and error structure.
- `text-input`: the field used 3 times.
- `date-picker`: a date field with a calendar, for dates near today.
- `date-range-picker`, `period-picker`: a start and an end date.
- `error-summary`: lists every error at the top of the form.
