## When to use

- Ask for a start and an end time on one day: opening hours, a room booking, a delivery window.

## When not to use

- Only one time matters: use `time-picker`.
- The range can run past midnight or over several days: use two `date-time-picker` controls.
- The user chooses a first and a last date: use `date-range-picker`.
- There are only a few fixed windows, such as morning and afternoon: use `radio-group`.

## Content rules

1. The legend names the range in sentence case with no colon: "Support hours".
2. The labels are "Start" and "End". Use other words only where they read better with the legend: "From" and "Until".
3. State the time zone with `zone` and `zoneName` whenever the people who answer can be in more than one zone. The submitted times have no time zone in them.
4. Errors state the fix: "Enter an end time", "Enter an end time of 9:30 a.m. or later".
5. Say why a limit exists in the hint: "The building is open from 8 a.m. to 6 p.m."

## Accessibility

- 1.3.1 Info and relationships: the two fields are in a `fieldset` with a `legend`. Each field has its own `label`, hint, and error. The hint and the error of the pair are joined to the group by `aria-describedby`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: a field says what is wrong with its own text. The group says what is wrong with the two together, after the user leaves the group. Each message starts with "Error:" for screen readers.
- 2.1.1 Keyboard: typing alone completes the task. The lists of times are an additional way to choose.
- 2.4.3 Focus order: the start comes before the end.
- 3.2.2 On input: choosing a start does not move focus to the end, and does not change an end that is already there.

## Related items

- `time-picker`: the field this control is made of.
- `date-time-picker`: one moment with a date and a time.
- `date-range-picker`: a first and a last date.
