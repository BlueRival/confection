## When to use

- Choose a time by touch, where large numbers are easier than typing: a kiosk, a tablet, a phone.
- Choose a time that is a round number of minutes, such as the start of an appointment or a reminder.
- Show which hours can be chosen, with the others crossed out.

## When not to use

- The page needs a field that submits a time: use `time-picker`. The clock alone submits nothing.
- The user types the time, or needs an exact minute such as 9:37: use `time-picker`. The dial shows every fifth minute.
- The user needs a start and an end time: use two `time-picker` elements in a `fieldset`, as the example "Start and end time" shows.
- The user chooses a few open times of one day: use `radio-group`, with one choice for each time.

## Content rules

1. Name the clock for the time it sets: "Start time", "Reminder".
2. Times read the way the language of the page writes them: "2:30 p.m." in American English, "14:30" in Spanish. A language that counts 24 hours has no a.m. or p.m. choice; its dial shows 0 to 11 on the outer ring and 12 to 23 on the inner ring. In code times are always hh:mm in 24 hours: "14:30".
3. A page that limits the times says why in text near the clock: "Visits are from 8:30 a.m. to 5:00 p.m."
4. Show the time zone in text near the clock when people in other time zones use the page.

## Accessibility

- 1.3.1 Info and relationships: the clock is a group named by its label and the chosen time. Each dial is a list named "Hours" or "Minutes".
- 1.4.1 Use of color: the chosen number is filled and the hand points at it. The hour or the minute whose dial shows has a line under it. A number that cannot be chosen has a line through it.
- 1.4.11 Non-text contrast: the fill, the hand, and the focus ring meet 3:1 in both modes.
- 2.1.1 Keyboard: the dial has one Tab stop. The arrow keys move around the dial, Home and End go to the first and last number, and Enter and Space choose. After an hour is chosen, focus moves to the minutes.
- 2.5.7 Dragging movements: nothing needs a drag. Every number is a click or a tap.
- 2.5.8 Target size: each number is 40 by 40 px.
- 4.1.2 Name, role, value: each number is named with its whole time, such as "2:30 p.m."
- ARIA pattern: Listbox, of the WAI-ARIA Authoring Practices.

## Related items

- `time-picker`: a text field with a list of times.
- `fieldset`: groups two pickers that are one answer, as the examples "Start and end time" and "Date and time" show.
- `calendar`: the same kind of surface for dates.
