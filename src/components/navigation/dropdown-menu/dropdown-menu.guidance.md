## When to use

- A page, card, or table row has 3 or more related actions and only room for one control, such as "View details", "Export", and "Delete project" on a table row.
- A header has no room for its navigation: a menu with `icon-start="menu"` holds the links.
- A secondary action set belongs next to a primary action, such as "More actions" next to "Save".
- Something other than a button with a label opens a menu, such as the avatar and the name of the person who is signed in: put it in the `trigger` slot, and set `variant="plain"` when it brings its own look.

## When not to use

- There is 1 action, or 2 actions that fit on the screen: use `button` or `button-group`.
- The user chooses a value for a form field: use `select`.
- The items go to other pages, and there is room to show them: give the same list to `side-navigation` or `primary-navigation`.
- The list is long, needs search, or holds more than 10 items: use a `combobox` or a dedicated page.
- The content is not a list of actions, such as a form or a description: use `popover`.

## Content rules

1. The trigger label names the group: "Actions", "More actions", "Export". A trigger with `show="icon"` has an accessible name that names the object: "Actions for storefront-prod".
2. Content in the `trigger` slot that has no text, such as an avatar alone, needs a `label` that names the menu: "Account of Jordan Rivera". Content in the `header` slot says whose menu it is, in 1 or 2 lines, and holds nothing to press.
3. Each item starts with a verb and names the result: "View details", "Export CSV", "Delete project".
4. Use sentence case and no final period. Keep the label to 1 to 4 words.
5. Put the most used items first and destructive items last, below a divider.
6. Use at most 7 items. Use an icon on every item or on none.
7. A destructive item opens a `confirmation-dialog`. The menu does not delete on its own.
8. Give each group of more than 2 items a short heading: "Columns", "Order". Keep items that a person checks in a group of their own.
9. Use `type: 'checkbox'` for settings that go on and off, and `type: 'radio'` for one choice out of a few. Name the setting, not the action: "Show totals".
10. Use a submenu for choices of one kind, such as file formats, with at most 7 items. Name it so that the item and the choice read together: "Export as", then "PDF". A menu with a submenu does not scroll, so keep it to 10 items.
11. Show a `shortcut` only when the page listens for those keys. The menu shows the text and does nothing with the keys.

### The entries

`items` is a list of entries, and it is the same list in `dropdown-menu`, `context-menu`, `menubar`, `side-navigation` and `primary-navigation`. So one list can stand at the side of a wide page and open from a button on a narrow one.

| Field                         | What it does                                                                              |
| ----------------------------- | ----------------------------------------------------------------------------------------- |
| `label`                       | The words of the entry.                                                                   |
| `href`                        | The address that it leads to. Without one, the entry is a button.                         |
| `value`                       | What `cf-select` reports when a person chooses the entry. Without it, the label.          |
| `icon`                        | An icon before the words.                                                                 |
| `current`                     | Marks the page that is open now.                                                          |
| `disabled`                    | Keeps the entry in its place, and lets nobody choose it.                                  |
| `warning`                     | Marks an action that cannot be undone.                                                    |
| `divider`, `heading`          | A line, and words, above the entry.                                                       |
| `children`                    | The entries below this one: a submenu in a menu, and a group in a navigation.             |
| `shortcut`, `type`, `checked` | Keys at the end of an entry, and an entry that a person checks. Only the menus draw them. |

## Accessibility

- 1.4.1 Use of color: a warning item has a label that names the destructive result, and sits below a divider.
- 1.4.3 Contrast (minimum): item text meets 4.5:1 on `color.background.surface-raised` in every state, in both modes.
- 1.4.13 Content on hover or focus: the menu opens on activation only, stays open until dismissed, and Escape closes it.
- 2.1.1 Keyboard: every action works from the keyboard. Right opens a submenu, and Left or Escape closes it.
- 2.4.3 Focus order: focus moves into the menu on open and returns to the trigger on Escape and on choosing an item.
- 2.4.7 Focus visible: the focus ring sits inside the item and meets 3:1.
- 2.5.8 Target size (minimum): the trigger and every item are at least 40 px tall. A plain trigger is as large as its content: make that content at least 24 px in both directions.
- 4.1.2 Name, role, value: the trigger sets `aria-haspopup="menu"`, `aria-expanded`, and `aria-controls`. The menu has `role="menu"` and is named by the trigger. Items have `role="menuitem"`, or `menuitemcheckbox` or `menuitemradio` with `aria-checked`. A heading names its group. A disabled item sets `aria-disabled`.
- ARIA pattern: Menu Button (WAI-ARIA Authoring Practices).

## Related items

- `button`: the trigger is a button.
- `context-menu`: the menu that opens on a right click.
- `side-navigation`: the same list of entries, which stays on the page.
- `button-group`: related actions that stay visible.
- `combo-button`: one action with other ways to do it in a menu.
- `select`: the user chooses a value for a field.
- `confirmation-dialog`: confirms a destructive item.
- `table`: row actions sit in the last column of a table.
