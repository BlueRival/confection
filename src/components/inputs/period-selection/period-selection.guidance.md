## When to use

- Reports and dashboards: spend, usage, findings, or request volume over a time period.
- Exports that cover a time period, which use the period that is on screen.
- Any page where the same numbers change when the period changes.

## When not to use

- Entering a single date in a form, such as a project start date: use a date text input with the `form-field` rules.
- Filtering a list by something other than time: use `filtering-and-search`.
- Showing a fixed period that the user cannot change, such as a monthly invoice: print the period as a statement and show no controls.

## Content rules

1. The statement uses full month names and 4-digit years: "October 1, 2026 to October 30, 2026". When the period is a whole calendar month, the statement writes "September 2026".
2. A preset adds its name in parentheses: "January 1, 2026 to October 30, 2026 (this fiscal year, fiscal year 2026)".
3. A fiscal year is written "fiscal year 2026" and the page says once that it starts January 1. The select hint says "The company fiscal year starts January 1."
4. The select label is "Period". The preset names are "Last 7 days", "Last 30 days", "This month", "Last month", "This fiscal year", and "Custom range".
5. The statement is also the caption or heading of the data, so a screen reader user and a printed page get the same words.
6. When the source data is not complete through the end date, the statement adds one sentence: "Billing data is complete through October 28, 2026."
7. Error messages state the fix and the format. They do not blame the user.
8. The statement is drawn by the element from the period, so it is never an attribute. The data is the content between the tags, and the labels of the controls are fixed.

## Accessibility

- 1.3.1 Info and relationships: the controls are in a `form` labelled "Reporting period". Each field has a visible label above it and a hint tied to it with `aria-describedby`. The statement is a real heading element. The `heading-level` setting (1 to 6, default 2) gives it the level that fits the page outline.
- 3.3.1 Error identification and 3.3.3 Error suggestion: each message names the field, the problem, and the format.
- 3.3.2 Labels or instructions: the date format is in the hint, not only in a placeholder.
- 4.1.3 Status messages: the live region (`role="status"`) announces "Showing October 1 to October 30, 2026" after the data changes. It is not announced on first load.
- 2.1.1 Keyboard: every control works with the keyboard alone, and no control uses a gesture.
- 2.5.8 Target size: every control is at least 24 by 24 CSS pixels.
- ARIA pattern: None. The controls are native.

## Related items

- `filtering-and-search`: filters that apply together with the period.
- `drill-down`: carries the period to the next level.
- `form-field`, `select`, `text-input`, `button`, `error-summary`: the parts.
- `metric-strip`: shows the period above its stat blocks.
