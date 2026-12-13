## When to use

- A page has 2 to 5 actions of one kind that people take often, such as the things they can add, and the page is long enough to scroll its buttons out of view.

## When not to use

- There is one action: use `floating-action-button`.
- There are more than 5 actions, or they are of different kinds: use `dropdown-menu` in the heading of the page.
- The actions apply to one row or one card: place a `dropdown-menu` there.
- The entries are the sections of the application: use `bottom-navigation`.

## Content rules

1. Use one on a page, and no `floating-action-button` next to it.
2. The `label` says what the actions have in common: "Add to the project".
3. Name each action with a verb and a thing, and give each one its own icon.
4. Put the action that people take most often last, nearest to the button.
5. Leave out actions that delete. Place those next to the thing they delete.
6. Place it in the page as the guidance of `floating-action-button` says, also on a page with a `bottom-navigation`.

## Accessibility

- 2.1.1 Keyboard: Enter, Space and the down arrow open the list at the first action, and the up arrow opens it at the last. The arrows move between the actions, Escape closes the list, and Tab closes it and moves on.
- 2.4.3 Focus order: the focus goes into the list when it opens, and back to the button when an action is chosen or Escape is pressed.
- 2.5.8 Target size: the button is 56 px and each action at least 44 px high.
- 4.1.2 Name, role, value: the button says that it opens a menu and whether the menu is open, and each action is a menu item with its name shown.

## Related items

- `floating-action-button`: a floating button for one action.
- `dropdown-menu`: a list of actions in the flow of the page.
- `bottom-navigation`: the main sections at the same edge.
