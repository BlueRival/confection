## When to use

- One action is used most of the time and 2 to 6 related actions are used sometimes, such as "Save request" with "Save as draft".
- The main action runs without opening the menu.

## When not to use

- All actions have the same weight: use `dropdown-menu`.
- There are 2 actions that fit on the screen: use `button-group`.
- The user chooses a value for a field: use `select`.
- The related actions are destructive and unrelated to the main action: use `dropdown-menu`.

## Content rules

1. The main label starts with a verb: "Save request".
2. Each item starts with a verb and names a variation of the main action or a related action: "Save as draft".
3. Use sentence case, no final period, and 1 to 4 words.
4. Use at most 7 items. Put destructive items last, below a divider.
5. A destructive item opens a `confirmation-dialog`.

## Accessibility

- 1.4.3 Contrast (minimum): button and item text meet 4.5:1 in every state, in both modes.
- 2.1.1 Keyboard: every action works from the keyboard.
- 2.4.3 Focus order: focus moves into the menu on open and returns to the menu button.
- 2.4.7 Focus visible: each button shows its own ring. The focused button is raised above its neighbor.
- 2.5.8 Target size (minimum): both buttons and every item are at least 32 px tall; the default is 40 px.
- 4.1.2 Name, role, value: the menu button sets `aria-haspopup="menu"`, `aria-expanded`, `aria-controls`, and `aria-label` ("More actions"). A disabled item sets `aria-disabled`.
- ARIA pattern: Menu Button (WAI-ARIA Authoring Practices).

## Related items

- `dropdown-menu`: a menu with no main action. Its menu pattern is copied here.
- `export-button`: a menu of file formats.
- `button`, `button-group`: the buttons it joins.
- `confirmation-dialog`: confirms a destructive item.
