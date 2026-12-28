## When to use

- Ask for a period that the user chooses freely: a billing period for an export, a date range for findings.
- Ask for a period where seeing the days between the dates helps, such as a leave or a project phase.
- Choose the period of a report or a dashboard. Set `presets` to offer ready ranges such as "Last 30 days" and "Last fiscal year", and `preset` to start with one of them.

## When not to use

- The page reports one fixed period: print the period as text and show no control.
- The user needs 1 date: use `date-picker`.
- The period is always a whole month or the Example Company fiscal year: use a `select`.
- The page only shows days and no field submits them: use `calendar`.

## Content rules

1. The legend names the range in sentence case with no colon: "Billing period".
2. The labels are "Start date" and "End date".
3. The control adds the format after the hint: "Use the format MM/DD/YYYY, for example 07/01/2026."
4. Errors state the problem and the fix: "Enter a start date in the format MM/DD/YYYY, for example 07/01/2026", "The end date must be on or after the start date", "The range cannot be longer than 90 days. Choose a shorter range."
5. Once both fields hold a date, the range in words takes the place of the format, with the name of its ready range: "January 1, 2026 to October 30, 2026 (this fiscal year, fiscal year 2026)". Use the same words above the data of a report.
6. Offer only ready ranges that fit the limits. One that does not fit is shown as not available.
7. Say why a limit exists in the hint: "Billing data is complete through October 28, 2026."

## Accessibility

- 1.3.1 Info and relationships: the 2 fields are in a `fieldset` with a `legend`. Each field has a `label`. The hint is joined to both fields and the group by `aria-describedby`, and each message to its field.
- 3.3.1 Error identification and 3.3.3 Error suggestion: each message names the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"` on its field.
- 1.4.1 Use of color: the start and end are filled, the days between are a band, and the end being picked is an outline.
- 2.1.1 Keyboard: typing alone completes the task. The calendar is an additional way to choose.
- 4.1.2 Name, role, value: the ready ranges are buttons in a named group, and `aria-pressed` marks the chosen one. The focus starts on it when the popup opens.
- 2.4.3 Focus order: closing the popup returns focus to the button that opened it.
- 2.5.8 Target size: each day and button is at least 32 px.
- 4.1.3 Status messages: the status line in the popup is a polite live region.
- ARIA pattern: Date Picker Dialog of the WAI-ARIA Authoring Practices, with a range. The popup does not trap focus. Tab leaves the control and closes the popup.

## Related items

- `calendar`: the month grid in the popup.
- `date-picker`: 1 date with a calendar.
