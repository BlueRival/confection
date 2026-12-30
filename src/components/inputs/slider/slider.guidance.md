## When to use

- The exact value matters less than where it falls in a range: an alert threshold, a retention period, a volume.
- The user compares settings by moving them and watching the effect.
- With `range`: the answer is a lowest and a highest number, such as a price, an age or a length of stay, and the person watches a list change with it.
- The range is bounded and has at most a few hundred steps.

## When not to use

- The answer is a range of dates or times: use `date-range-picker`, or two `time-picker` elements as the example "Start and end time" shows.
- The user must enter an exact value, such as a dollar amount or a count. Prefer `number-input`. Typing an exact number is faster, easier to do with a keyboard or a screen reader, and easier to do with a tremor than placing a handle on a track. For an exact range, use two number inputs.
- The range is unbounded or has very many steps.
- The choice is between a few named options: use `radio-group`, or `button-group` with `selection`.
- A single yes or no: use `switch`.

## Content rules

1. The label names what the slider sets, with no colon: "Alert when spending reaches".
2. The value shows the unit: "80%" and "90 days". Put the unit in the `unit` attribute and not in the label.
3. The hint says what the value does and the limits that matter: "Security logs need at least 30 days."
4. Use steps that match how people think: 5 for percentages, 1 for days.
5. Do not use a slider for a value the user must get exactly right. Add the number field or use `number-input`.
6. With `range`, `start-label` and `end-label` are words that only a screen reader says, after the label: "Length of stay, lowest". Change them when other words fit better, such as "shortest" and "longest".

## Accessibility

- 1.3.1 Info and relationships: the label is a `label` for the range input. The hint and error are joined by `aria-describedby`.
- 1.3.1 with `range`: the two handles are in a group that has the label as its name, and the hint and the error as its description.
- 1.4.11 Non-text contrast: the handle and the rail edge meet 3:1 against the surface in both modes.
- 2.1.1 Keyboard: with `range`, each handle is a stop of the Tab key. The arrow keys, Page Up, Page Down, Home, and End move it, up to the other handle.
- 2.4.7 Focus visible: the focus ring on the handle meets 3:1. With `range`, the handle with the focus lies on top.
- 2.5.1 Pointer gestures: dragging is never required. The arrow keys, Home, End, and the number field give the same result.
- 2.5.7 Dragging movements: the number field gives a way to set the value with no drag. A press on the track also sets the value. With `range` it moves the closer handle.
- 2.5.8 Target size: the handle is 24 px and the track is 44 px tall.
- 4.1.2 Name, role, value: the native range input exposes its role, its value, and the text of the value with its unit in `aria-valuetext`.
- ARIA pattern: native `input type="range"`, which is the WAI-ARIA slider pattern. No ARIA role is added.

## Related items

- `number-input`: the item to prefer for an exact value, and the field beside the track.
- `form-field`: the label, hint, and error structure.
- `date-range-picker`: a range of dates.
- `filter-bar`: the filters of a list.
- `radio-group`, `button-group`: choices between a few named options.
- `progress-bar`: shows a value that the user does not set.
