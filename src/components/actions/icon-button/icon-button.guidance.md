## When to use

- A toolbar, a card header, or a table row has an action and no room for a label, such as "Edit budget" or "Copy link".
- The icon is a common symbol that users know, such as close, download, edit, or filter.
- A control turns a setting on and off and the icon shows the state, such as "Watch storefront-prod".

## When not to use

- The icon is not a common symbol, or there is room for a label: use `button` with a label and an icon.
- The action opens a list of actions: use `dropdown-menu` with `icon-only`.
- The action goes to another page and does nothing else: use `link`.
- The user chooses 1 of several modes: use `segmented-control`.
- The action is the main action of a task: use `button` with a label.

## Content rules

1. The label states the action and names the object: "Edit budget", "Copy link to the finding", "Watch storefront-prod".
2. Do not use "Icon", "Button", or the icon's name as the label. Do not write "Click to".
3. Use sentence case and no final period. Keep the label to 2 to 6 words.
4. Use an icon that users know for the action. Use the same icon for the same action across the product.
5. A toggle label does not change when the state changes.
6. A count on the button is the number of items that wait, such as unread messages. Show 99+ for larger counts, and no count for 0. Use the dot when the number does not matter.
7. The badge label says what the count or the dot means in 1 to 3 words: "3 unread", "new version".

## Accessibility

- 1.1.1 Non-text content: the icon has no meaning of its own. The label is the text alternative.
- 1.4.1 Use of color: the toggle on state adds a heavier border and a filled surface.
- 1.4.11 Non-text contrast: the icon meets 3:1 against its surface, and the secondary border is decoration.
- 2.1.1 Keyboard: the button works with Tab, Enter, and Space.
- 2.4.7 Focus visible: the focus ring meets 3:1 against the canvas in both modes.
- 2.5.8 Target size (minimum): every size is 32 px or taller and as wide as it is tall.
- 4.1.2 Name, role, value: the native `button` or `a` gives the role. `aria-label` gives the name, with the meaning of the count or the dot after the label. A toggle sets `aria-pressed`. A disabled button sets `aria-disabled`.
- ARIA pattern: Button (WAI-ARIA Authoring Practices), including the toggle button.

## Related items

- `button`: a button with a visible label. Icon button reuses its classes.
- `tooltip`: shows the label.
- `button-group`: related icon buttons shown as one unit.
- `dropdown-menu`: an icon-only trigger that opens a list of actions.
- `segmented-control`: 1 choice from a set of modes.
