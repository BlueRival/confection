## When to use

- Choose a date near today, or a date where the day of the week matters: a maintenance window, a review date, a reporting period.
- Choose a range of dates, such as a reporting period, with the range highlighted.
- Show the available and unavailable dates of a booking or scheduling task.
- Sit inside `date-picker`, `date-range-picker`, and `period-picker`, which add a text field around it.

## When not to use

- The page needs a field that submits a date: use `date-picker`. The calendar alone submits nothing.
- The page shows events by day, such as a schedule: a calendar chooses dates and does not lay out events.

## Content rules

1. The title is the full month name and the 4-digit year: "October 2026".
2. Each day has an accessible name with the weekday and the full date: "Friday, October 30, 2026". Today adds ", today".
3. The buttons read "Previous month" and "Next month". The title is a button too: it opens the months and the years, so a date 30 years back takes four clicks.
4. A page that limits dates says why in text near the calendar: "Reviews start on business days."
5. Dates are written as ISO dates in code, and as full dates in text.

## Accessibility

- 1.3.1 Info and relationships: the grid is a table with column headings, and each month's grid is named by its title.
- 1.4.1 Use of color: selected, today, in range, and unavailable each differ by shape or weight. A selected day is filled, today has a ring and a number in the brand color, a range is a band with round ends, an unavailable day has a line through it.
- 1.4.11 Non-text contrast: the ring, the fill, and the focus ring meet 3:1 in both modes.
- 2.1.1 Keyboard: the grid has one Tab stop. The arrow keys move by a day or a week, Home and End to the first or last day of the week, Page Up and Page Down by a month, and with Shift by a year. Enter and Space choose the focused day.
- 2.4.3 Focus order: one Tab stop in the grid, with arrow keys inside it. The choice of a month and a year has one for the months and one for the years. After a month is chosen the focus goes on to its days, and Escape brings it back to the title.
- 2.5.8 Target size: each day is 40 by 40 px.
- 4.1.3 Status messages: the month title is a polite live region.
- ARIA pattern: Date Picker Dialog, grid part, of the WAI-ARIA Authoring Practices.

## Related items

- `date-picker`: a text field with a calendar button.
- `date-range-picker`: 2 date fields and a 2-month calendar.
- `period-picker`: reporting periods with presets.
- `date-input`: 3 fields for a date the user knows.
