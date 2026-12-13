## When to use

- Expert users work in dense lists, such as a table of service projects, and want actions at the place they are working.
- The same actions are also available in another visible control, such as a row actions button.

## When not to use

- The actions are the only way to reach a function: a context menu is a shortcut and is never the only path. Add a visible control, such as `dropdown-menu` on the row.
- The user is on a touch device with no right click: provide the visible control.
- The menu is for the whole page: use `dropdown-menu` or `menu-button`.

## Content rules

1. Each item starts with a verb and names the result: "Open project", "Copy project ID", "Delete project".
2. Use sentence case and no final period. Keep the label to 1 to 4 words.
3. Put the most used items first and destructive items last, below a divider.
4. Use at most 7 items. A destructive item opens a `confirmation-dialog`.
5. Headings, shortcuts, submenus and items that a person checks follow the rules of `dropdown-menu`.

## Accessibility

- 1.4.3 Contrast (minimum): item text meets 4.5:1 in every state in both modes.
- 2.1.1 Keyboard: Shift+F10 and the Menu key open the menu, so the shortcut is not pointer only.
- 2.4.3 Focus order: focus moves into the menu on open and returns to the opening element on close.
- 2.4.7 Focus visible: the focus ring sits inside the item and meets 3:1.
- 2.5.1 Pointer gestures: the right click has an equivalent single-pointer path through the visible control.
- 2.5.8 Target size (minimum): every item is at least 40 px tall.
- 4.1.2 Name, role, value: the menu has `role="menu"` and an accessible name. Items have `role="menuitem"`, or `menuitemcheckbox` or `menuitemradio` with `aria-checked`.
- ARIA pattern: Menu (WAI-ARIA Authoring Practices).

## Related items

- `dropdown-menu`: the visible control with the same actions.
- `menu-button`: a menu opened by a button.
- `data-table`: rows that open a context menu.
- `confirmation-dialog`: confirms a destructive item.
