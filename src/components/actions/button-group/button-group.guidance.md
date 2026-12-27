## When to use

- 2 to 5 actions belong together and stay visible, such as "Download", "Copy link", and "Email report".
- Previous and next controls that act on the same content.
- A toolbar of icon buttons above a list or an editor, where 1 Tab stop for the whole set helps keyboard users: set `toolbar`.
- The user chooses 1 of 2 to 5 short options and the choice stays visible, such as List, Board, and Calendar for a view, or Day, Week, and Month for a period: set `selection="single"`.
- The user turns several related things on and off, such as Open and Closed items in a list: set `selection="multiple"`.

## When not to use

- There are more than 5 actions, or they do not fit: use `dropdown-menu`.
- There are more than 5 choices, or their labels are long: use `select`.
- The choice is a question in a form, with a label that a person reads first: use `radio-group`.
- Each choice shows different content in its own panel: use `tabs`.
- The buttons are the actions of a form: place them in a cluster or a stack, with the primary action first.
- The items go to other pages: use `tabs`, `primary-navigation`, or `pagination`.
- There is 1 action: use `button`. There is 1 setting that is on or off: use `switch`.

## Content rules

1. Group buttons that act on the same thing. Name the group: "Share the October cost report", "Finding actions". A group with a choice is named for what the choice changes: "View", "Period".
2. The label of an action starts with a verb and names the result. See `button`. The label of a choice is 1 or 2 words that name the choice: "List", "Board".
3. Use the same button variant and size inside an attached group. Use secondary or tertiary buttons. A choice has a look of its own and needs no variant.
4. Put the most used button first, or keep a natural order such as Day, Week, Month.
5. Use at most 5 buttons. Use an icon on every button or on none.
6. A group holds actions or choices, never both. With `selection="multiple"`, every combination makes sense, and so does no choice at all.

## Accessibility

- 1.3.1 Info and relationships: the group has `role="group"`, `role="toolbar"`, or `role="radiogroup"`, and an accessible label. A vertical toolbar sets `aria-orientation="vertical"`.
- 1.4.1 Use of color: the chosen button has a raised surface and a 2 px border, not a color change alone.
- 1.4.3 Contrast (minimum): the text of a choice meets 4.5:1 on the track and on the chosen surface in both modes.
- 1.4.11 Non-text contrast: shared borders keep the 3:1 contrast of the button border, or the buttons are separated by their own surfaces. The border of the chosen button meets 3:1 against the track.
- 2.1.1 Keyboard: every button is reachable and works from the keyboard.
- 2.4.3 Focus order: a toolbar and a single choice keep 1 Tab stop and follow the visual order with the arrow keys.
- 2.4.7 Focus visible: the focused button draws above its neighbors.
- 2.5.8 Target size (minimum): the group does not shrink its buttons below 24 px.
- 4.1.2 Name, role, value: with `selection="single"` each button has `role="radio"`, `aria-checked`, and its place in the group, so a screen reader says "2 of 3". With `selection="multiple"` each button has `aria-pressed`.
- ARIA pattern: Toolbar (WAI-ARIA Authoring Practices) for a toolbar, Radio Group for a single choice, and Button, as toggle buttons, for several choices. A plain group has no pattern.

## Related items

- `button`: the items in a group.
- `radio-group`: a choice in a form, shown as radio buttons.
- `tabs`: choices that each show their own panel.
- `dropdown-menu`: actions that do not fit.
- `pagination`: previous and next controls for pages of results.
