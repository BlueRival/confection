## When to use

- 2 to 5 actions belong together and stay visible, such as "Download", "Copy link", and "Email report".
- Previous and next controls that act on the same content.
- A toolbar of icon buttons above a list or an editor, where 1 Tab stop for the whole set helps keyboard users.

## When not to use

- There are more than 5 actions, or they do not fit: use `dropdown-menu`.
- The user chooses 1 of several modes and the choice stays selected: use `segmented-control`.
- The buttons are the actions of a form: place them in a cluster or a stack, with the primary action first.
- The items go to other pages: use `tabs`, `primary-navigation`, or `pagination`.
- There is 1 action: use `button`.

## Content rules

1. Group buttons that act on the same thing. Name the group: "Share the October cost report", "Finding actions".
2. Each button label starts with a verb and names the result. See `button`.
3. Use the same button variant and size inside an attached group. Use secondary or tertiary buttons.
4. Put the most used button first.
5. Use at most 5 buttons. Use an icon on every button or on none.

## Accessibility

- 1.3.1 Info and relationships: the group has `role="group"` or `role="toolbar"` and an accessible label, and a vertical toolbar sets `aria-orientation="vertical"`.
- 1.4.11 Non-text contrast: shared borders keep the 3:1 contrast of the button border, or the buttons are separated by their own surfaces.
- 2.1.1 Keyboard: every button is reachable and works from the keyboard.
- 2.4.3 Focus order: a toolbar keeps 1 Tab stop and follows the visual order with the arrow keys.
- 2.4.7 Focus visible: the focused button draws above its neighbors.
- 2.5.8 Target size (minimum): the group does not shrink its buttons.
- ARIA pattern: Toolbar (WAI-ARIA Authoring Practices) for a toolbar. A plain group has no pattern.

## Related items

- `button`, `icon-button`: the items in a group.
- `segmented-control`: a group of options where 1 stays selected.
- `dropdown-menu`: actions that do not fit.
- `pagination`: previous and next controls for pages of results.
