## When to use

- Filter a list by a lowest and a highest number: a price, an age, a length of stay.
- The person compares ranges by moving the two ends and watching the list change.
- The range is bounded and has at most a few hundred steps.

## When not to use

- The answer is one number: use `slider` or `number-input`.
- Both numbers must be exact: use two `number-input` fields.
- The range is two dates or two times: use `date-range-picker` or `time-range-picker`.

## Content rules

1. The label names what the range limits, with no colon: "Length of stay".
2. Put the unit in the `unit` attribute and not in the label.
3. The hint says which limits matter: "Most rooms have a shortest stay of 2 days."
4. Use steps that match how people think: 5 for percentages, 1 for days, 10 for prices.
5. `start-label` and `end-label` are words that only a screen reader says, after the label: "Length of stay, lowest". Change them when other words fit better, such as "earliest" and "latest".

## Accessibility

- 1.3.1 Info and relationships: the two thumbs are in a group that has the label as its name, and the hint and the error as its description.
- 1.4.11 Non-text contrast: the thumbs and the rail edge meet 3:1 against the surface in both modes.
- 2.1.1 Keyboard: each thumb is a stop of the Tab key. The arrow keys, Page Up, Page Down, Home, and End move it, up to the other thumb.
- 2.4.7 Focus visible: the focus ring on the thumb meets 3:1. The thumb with the focus lies on top.
- 2.5.7 Dragging movements: a press on the track moves the closer thumb with no drag.
- 2.5.8 Target size: each thumb is 24 px and the track is 44 px tall.
- 4.1.2 Name, role, value: each native range input exposes its role, its name, and its value with the unit in `aria-valuetext`.
- ARIA pattern: slider with two thumbs, with native `input type="range"`.

## Related items

- `slider`: one number on a track.
- `number-input`: an exact number.
- `date-range-picker`, `time-range-picker`: a range of dates or times.
- `filter-bar`: the filters of a list.
