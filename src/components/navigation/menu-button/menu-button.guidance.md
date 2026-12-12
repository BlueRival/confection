## When to use

- A control opens a short list of actions or links and the list is not shown until the user asks, such as "Menu" on a narrow screen that holds the site navigation.
- A product needs the general menu button with a leading icon, such as the menu icon, and a label.

## When not to use

- A page, card, or table row has a group of related actions with a chevron: use `dropdown-menu`, which is the specialized form of this component.
- The account actions of the signed-in person: use `user-menu`.
- The menu opens on a right click on a row or item: use `context-menu`.
- The user chooses a value for a field: use `select`.
- The list is long or needs search: use `global-search` or a dedicated page.

## Content rules

1. The label names what opens: "Menu", "Navigation", "Actions".
2. Each item starts with a verb or is the name of a page: "Projects", "Export CSV".
3. Use sentence case and no final period. Use at most 7 items.
4. An icon-only trigger has an accessible name that says what it opens: "Menu".

## Accessibility

- 1.4.3 Contrast (minimum): trigger and item text meet 4.5:1 in every state in both modes.
- 2.1.1 Keyboard: every item works from the keyboard.
- 2.4.3 Focus order: focus moves into the menu on open and back to the trigger on Escape and on choosing an item.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.3 Label in name: the accessible name contains the visible label.
- 2.5.8 Target size (minimum): the trigger and every item are at least 40 px tall.
- 4.1.2 Name, role, value: the trigger sets `aria-haspopup="menu"`, `aria-expanded`, and `aria-controls`. The menu has `role="menu"`.
- ARIA pattern: Menu Button (WAI-ARIA Authoring Practices).

## Related items

- `dropdown-menu`: the specialized form, with a chevron and a group name.
- `user-menu`: the menu for the signed-in person.
- `context-menu`: the menu that opens on a right click.
- `primary-navigation`, `side-navigation`: the navigation that the menu button opens in the narrow range.
