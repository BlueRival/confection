## When to use

- A page, card, or table row has 3 or more related actions and only room for one control, such as "View details", "Export", and "Delete project" on a table row.
- A header has no room for its navigation: a menu with `icon-start="menu"` holds the links.
- A secondary action set belongs next to a primary action, such as "More actions" next to "Save".

## When not to use

- There is 1 action, or 2 actions that fit on the screen: use `button` or `button-group`.
- The user chooses a value for a form field: use `select`.
- The items go to other pages as site navigation, and there is room to show them: use navigation links or `tabs`.
- The list is long, needs search, or holds more than 10 items: use a `combobox` or a dedicated page.
- The content is not a list of actions, such as a form or a description: use `popover`.

## Content rules

1. The trigger label names the group: "Actions", "More actions", "Export". A trigger with `show="icon"` has an accessible name that names the object: "Actions for storefront-prod".
2. Each item starts with a verb and names the result: "View details", "Export CSV", "Delete project".
3. Use sentence case and no final period. Keep the label to 1 to 4 words.
4. Put the most used items first and destructive items last, below a divider.
5. Use at most 7 items. Use an icon on every item or on none.
6. A destructive item opens a `confirmation-dialog`. The menu does not delete on its own.
7. Give each group of more than 2 items a short heading: "Columns", "Order". Keep items that a person checks in a group of their own.
8. Use `type: 'checkbox'` for settings that go on and off, and `type: 'radio'` for one choice out of a few. Name the setting, not the action: "Show totals".
9. Use a submenu for choices of one kind, such as file formats, with at most 7 items. Name it so that the item and the choice read together: "Export as", then "PDF". A menu with a submenu does not scroll, so keep it to 10 items.
10. Show a `shortcut` only when the page listens for those keys. The menu shows the text and does nothing with the keys.

## Accessibility

- 1.4.1 Use of color: a warning item has a label that names the destructive result, and sits below a divider.
- 1.4.3 Contrast (minimum): item text meets 4.5:1 on `color.background.surface-raised` in every state, in both modes.
- 1.4.13 Content on hover or focus: the menu opens on activation only, stays open until dismissed, and Escape closes it.
- 2.1.1 Keyboard: every action works from the keyboard. Right opens a submenu, and Left or Escape closes it.
- 2.4.3 Focus order: focus moves into the menu on open and returns to the trigger on Escape and on choosing an item.
- 2.4.7 Focus visible: the focus ring sits inside the item and meets 3:1.
- 2.5.8 Target size (minimum): the trigger and every item are at least 40 px tall.
- 4.1.2 Name, role, value: the trigger sets `aria-haspopup="menu"`, `aria-expanded`, and `aria-controls`. The menu has `role="menu"` and is named by the trigger. Items have `role="menuitem"`, or `menuitemcheckbox` or `menuitemradio` with `aria-checked`. A heading names its group. A disabled item sets `aria-disabled`.
- ARIA pattern: Menu Button (WAI-ARIA Authoring Practices).

## Related items

- `button`: the trigger is a button.
- `user-menu`: the menu of the person who is signed in.
- `context-menu`: the menu that opens on a right click.
- `button-group`: related actions that stay visible.
- `combo-button`: one action with other ways to do it in a menu.
- `select`: the user chooses a value for a field.
- `confirmation-dialog`: confirms a destructive item.
- `table`: row actions sit in the last column of a table.
