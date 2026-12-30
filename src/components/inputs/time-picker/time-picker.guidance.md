## When to use

- Ask for a start time or an end time: a maintenance window, an appointment, a meeting.
- Ask for a time that is usually on the hour or the half hour, where choosing from a list is faster than typing.
- Ask for a time in a known range, such as the hours an office is open.

## When not to use

- The answer is a date: use `date-picker`.
- The answer is a length of time, such as 2 hours: use `select` or `text-input` with a unit.
- The user needs a time to the minute, such as 9:17 a.m.: this control accepts typed times, so keep it and state the format in the hint.
- The page shows a time and asks for nothing: write the time as text.

## Content rules

1. The label names the time in sentence case with no colon: "Maintenance window start time".
2. Times use digits, a colon, and "a.m." or "p.m." in lowercase: "9:30 a.m.", "12:00 p.m.". Use "noon" and "midnight" in running text. The list shows 12:00 p.m. and 12:00 a.m.
3. When the control has a time zone, the hint states it. The control adds the sentence "All times are UTC." for `zone="UTC"`.
4. Errors state the problem and the fix: "Enter a time in the format h:mm a.m. or p.m., for example 9:30 a.m.", "Add a.m. or p.m. to the time, for example 9:30 a.m."
5. Mark the times that are optional with "(optional)".

## Accessibility

- 1.3.1 Info and relationships: the label is a `label` for the input. The hint and error are joined by `aria-describedby`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.
- 3.3.2 Labels or instructions: the format, and the time zone when there is one, are visible in the hint at all times.
- 2.1.1 Keyboard: typing alone completes the task. The list is an additional way to choose.
- 1.4.1 Use of color: the chosen time has a check. The active time has the focus ring.
- 2.5.8 Target size: the field and each time in the list are 40 px tall.
- 4.1.2 Name, role, value: the input has `role="combobox"`, `aria-expanded`, `aria-controls`, and `aria-activedescendant`. The list has `role="listbox"`.
- ARIA pattern: Editable Combobox of the WAI-ARIA Authoring Practices, with a list that does not narrow.

## Related items

- `combobox`: the list and the field this control is built on.
- `date-picker`: the date that goes with a time.
- `form-field`, `text-input`: the label, hint, error, and field.
- The examples "Start and end time" and "Date and time": two pickers that are one answer, in a `fieldset`.
