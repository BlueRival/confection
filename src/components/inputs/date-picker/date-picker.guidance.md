## When to use

- Ask for a date near today, where the weekday or the position in the month helps: a maintenance window, a review date, a due date.
- Ask for a date the user knows, such as a date of birth. The user types it in any common form and needs no calendar.
- Ask for a date that some days cannot be chosen, such as weekends and company holidays.
- Ask for a date inside a range, such as a billing period that ends on a known date.

## When not to use

- The user picks a start and an end date: use `date-range-picker`.
- The page only shows a month and no field submits it: use `calendar`.
- The user enters a time of day: use `time-picker`.

## Content rules

1. The label names the date in sentence case with no colon: "Maintenance window start date".
2. The control adds the format after the hint, so the hint does not repeat it. Once the field holds a date, the date in words takes the place of the format: "Friday, October 30, 2026".
3. The button reads "Choose date", and "Change date, October 30, 2026" when a date is set.
4. Errors state the problem and the fix: "Enter a real date in the format MM/DD/YYYY, for example 07/01/2026", "Enter a date on or after 10/30/2026", "November 26, 2026 is not available. Enter a different date."
5. Say why a date is not available in the hint: "Weekends and company holidays are not available."
6. Mark the dates that are optional with "(optional)".
7. Set `autocomplete="bday"` for a date of birth, so the browser fills it in and a phone shows the keys for figures.

## Accessibility

- 1.3.5 Identify input purpose: `autocomplete=\"bday\"` names a date of birth.
- 1.3.1 Info and relationships: the label is a `label` for the input. The hint and error are joined by `aria-describedby`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.
- 3.3.2 Labels or instructions: the format is visible in the hint until the field holds a date, and the date in words after that.
- 2.1.1 Keyboard: typing alone completes the task. The calendar is an additional way to choose.
- 2.4.3 Focus order: the popup opens inside the control's order. Closing returns focus to the button.
- 2.5.8 Target size: the button and each day are at least 32 px, and the input is 40 px tall.
- 4.1.2 Name, role, value: the button names its action and states `aria-expanded`. The popup is a `dialog` named "Choose date".
- ARIA pattern: Date Picker Dialog of the WAI-ARIA Authoring Practices. The popup does not trap focus. Tab leaves the control and closes the popup.

## Related items

- `calendar`: the month grid in the popup.
- `date-range-picker`: a start and an end date.
- `time-picker`: a time of day.
- `form-field`, `text-input`: the label, hint, error, and field.
- The example "Date and time": a date picker and a time picker that are one answer, in a `fieldset`.
