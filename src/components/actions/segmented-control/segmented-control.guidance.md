## When to use

- The user switches the view of the same content, such as List, Board, and Calendar.
- The user switches a period or a scale, such as Day, Week, and Month.
- The user turns several related things on and off at once, such as Open and Closed items in a list: set `multiple`.
- There are 2 to 5 short options and the user benefits from seeing all of them at once.

## When not to use

- The choice is a value in a form that is submitted later: use `radio-group`.
- Each option shows different content in its own panel: use `tabs`.
- The options go to other pages: use `primary-navigation` or `side-navigation`.
- The options are actions rather than a choice: use `button-group`.
- There are more than 5 options, or the labels are long: use `select`.
- The control turns 1 setting on or off: use `switch`.

## Content rules

1. Use 2 to 5 options. Each label is 1 or 2 words in sentence case with no final period: "List", "Board", "Calendar".
2. Order options from the most used to the least used, or in a natural order such as Day, Week, Month.
3. Use an icon on every option or on none. Do not use an icon without a label.
4. The group label names what the options change: "View", "Period". Do not repeat the word "options".
5. All options show the same content in different ways. The options do not start actions.
6. With `multiple`, every combination makes sense, and so does no choice at all.

## Accessibility

- 1.4.1 Use of color: the selected segment has a raised surface, a 2 px border, and a heavier label, not a color change alone.
- 1.4.3 Contrast (minimum): segment text meets 4.5:1 on the track and on the selected surface in both modes.
- 1.4.11 Non-text contrast: the selected border meets 3:1 against the track.
- 2.1.1 Keyboard: the arrow keys, Home, End, Tab, Space, and Enter all work.
- 2.4.7 Focus visible: the focus ring meets 3:1 against the track in both modes.
- 2.5.8 Target size (minimum): every segment is 26 px or taller and at least as wide as it is tall, which meets the 24 px minimum.
- 4.1.2 Name, role, value: the container has `role="radiogroup"` and an accessible label. Each segment has `role="radio"` and `aria-checked`. A segment with an icon and a hidden label keeps its name in `aria-label`. With `multiple` the container has `role="group"` and each segment is a button with `aria-pressed`, reached with Tab. A disabled segment sets `aria-disabled`.
- ARIA pattern: Radio Group (WAI-ARIA Authoring Practices), with roving `tabindex`. With `multiple`: Button, as toggle buttons.

## Related items

- `radio-group`: a choice in a form, shown as radio buttons.
- `tabs`: options that each show their own panel.
- `button-group`: related actions.
- `select`: a choice from a long list.
- `switch`: 1 setting on or off.
