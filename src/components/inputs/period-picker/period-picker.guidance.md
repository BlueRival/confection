## When to use

- Reports and dashboards of spend, usage, findings, or request volume over a time period.
- Any page where the same numbers change when the period changes.

## When not to use

- The user enters 1 date in a form: use `date-picker` or `date-input`.
- The user enters a start and an end date in a form with no presets: use `date-range-picker`.
- The page reports one fixed period: print the period as a statement and show no control.
- The list is filtered by something other than time: use `filter-bar`.

## Content rules

1. The label is "Period". The preset names are "Last 7 days", "Last 30 days", "This month", "Last month", "This fiscal year", "Last fiscal year", and "Custom range".
2. The statement uses full month names and 4-digit years: "October 1, 2026 to October 30, 2026". A whole calendar month reads "September 2026".
3. A preset adds its name in parentheses: "January 1, 2026 to October 30, 2026 (this fiscal year, fiscal year 2026)".
4. A fiscal year is written "fiscal year 2026". The hint says "The company fiscal year starts January 1."
5. The messages are the messages of `date-range-picker`, with the end limit "The end date cannot be after today, October 30, 2026" and the length limit "The range cannot be longer than 366 days. Choose a shorter range."
6. The page repeats the statement as the caption or heading of its data, so screen reader and printed output match.

## Accessibility

- 1.3.1 Info and relationships: the select has a visible `label`. The custom range is a `fieldset` with 2 labelled fields. The hint is joined to the select by `aria-describedby`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: each message names the field, the problem, and the format.
- 3.3.2 Labels or instructions: the date format is in the hint at all times.
- 4.1.3 Status messages: a status region announces the new period after the data changes, and not on first load.
- 2.1.1 Keyboard: every control works with the keyboard alone.
- 2.5.8 Target size: every control is at least 32 px, and the select and fields are 40 px.
- ARIA pattern: native `select`, `fieldset`, `input`, and `button`, with the Date Picker Dialog pattern inside `date-range-picker`.

## Related items

- `period-selection`: the component that defines the presets and the page around the control.
- `date-range-picker`: the custom range.
- `select`, `button`, `error-summary`: the parts around it.
- `filter-bar`: filters that apply together with the period.
