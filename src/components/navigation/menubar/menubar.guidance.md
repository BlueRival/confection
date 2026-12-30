## When to use

- An application has many commands for one document or record, and people need them all the time, such as "File", "Edit", and "View" in an editor.
- The commands fall into 3 to 7 groups that people know from other programs.

## When not to use

- The entries go to other pages: use `primary-navigation`.
- The page has one group of commands: use `dropdown-menu`.
- People use a few commands most of the time: show them as buttons in a `button-group`.
- The commands belong to one row or item: use `dropdown-menu` or `context-menu`.

## Content rules

1. A menu name is one word: "File", "Edit", "View". Put the menus in the order people know from other programs, with "Help" last.
2. Each item starts with a verb or names the thing it opens: "New document", "Keyboard shortcuts". Keep the label to 1 to 4 words.
3. Use at most 10 items in a menu and 7 in a submenu. A menu does not scroll.
4. Use a submenu for choices of one kind, such as file formats. Name it so that the item and the choice read together: "Export as", then "PDF".
5. Put a destructive item last, below a divider. It opens a `confirmation-dialog`.
6. Keep an item that cannot be used now in its place and set `disabled`, so that people can learn where it is.
7. `label` names what the commands act on: "Document".
8. Each entry of `items` is a menu, and its `children` are the items. The guidance of `dropdown-menu` lists the fields of an item, and its rules for headings, shortcuts and items that a person checks hold here too.

## Accessibility

- 1.4.1 Use of color: a warning item has a label that names the destructive result.
- 1.4.10 Reflow: in a narrow window the names wrap, a menu is as wide as the bar, and a submenu opens inside its menu.
- 1.4.13 Content on hover or focus: the first menu opens on activation only. Escape closes an open menu or submenu.
- 2.1.1 Keyboard: every command works from the keyboard. Left and Right move along the bar, Down and Up open a menu and move in it, Right opens a submenu and Left closes it. Home, End, and letters move to an item.
- 2.4.3 Focus order: Tab stops once at the bar, and leaves it from any item. Focus returns to the menu name after a choice and on Escape.
- 2.4.7 Focus visible: the focus ring sits inside the name or the item and meets 3:1.
- 2.5.8 Target size (minimum): every name and item is at least 40 px tall.
- 4.1.2 Name, role, value: the bar has `role="menubar"` and a name. Names and items have `role="menuitem"`, items that a person checks have `menuitemcheckbox` or `menuitemradio` with `aria-checked`, and those that open a menu set `aria-haspopup` and `aria-expanded`. A disabled item sets `aria-disabled`.
- ARIA pattern: Menu and Menubar (WAI-ARIA Authoring Practices).

## Related items

- `dropdown-menu`: one group of commands behind one button.
- `context-menu`: the commands of one row or item.
- `primary-navigation`: links to the main pages.
- `confirmation-dialog`: confirms a destructive item.
