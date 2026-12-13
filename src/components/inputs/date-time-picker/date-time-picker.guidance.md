## When to use

- Ask for one moment that has a date and a time: the start of a maintenance window, an appointment, a scheduled report.
- Ask for a moment within limits, such as the opening hours of the first and the last day of a booking period.

## When not to use

- Only the date matters: use `date-picker`.
- Only the time matters, because the day is known: use `time-picker`.
- The user chooses a range of dates: use `date-range-picker`.
- The user chooses a start and an end time on one day: use `time-range-picker`.
- The page shows a moment and asks for nothing: write the date and time as text.

## Content rules

1. The legend names the moment in sentence case with no colon: "Maintenance window start".
2. The labels are "Date" and "Time". Use longer labels only where the page has more than one of these controls.
3. State the time zone with `zone` and `zoneName` whenever the people who answer can be in more than one zone. The submitted value has no time zone in it.
4. Errors state the fix: "Enter a time to go with the date", "Enter a date and time on or after October 30, 2026, 9:00 a.m."
5. Say why a limit exists in the hint: "The office is open from 8 a.m. to 5 p.m."

## Accessibility

- 1.3.1 Info and relationships: the two fields are in a `fieldset` with a `legend`. Each field has its own `label`, hint, and error. The hint and the error of the pair are joined to the group by `aria-describedby`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: a field says what is wrong with its own text. The group says what is wrong with the two together, after the user leaves the group. Each message starts with "Error:" for screen readers.
- 2.1.1 Keyboard: typing alone completes the task. The calendar and the list of times are additional ways to choose.
- 2.4.3 Focus order: the date comes before the time. Closing the calendar returns focus to the button that opened it.
- 3.2.2 On input: choosing a date does not move focus to the time.

## Related items

- `date-picker`, `time-picker`: the two fields this control is made of.
- `time-range-picker`: a start and an end time on one day.
- `date-range-picker`: a first and a last date.
