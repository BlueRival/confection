## When to use

- Several controls work on one thing on the page, such as a text, a picture, a list or a report, and the user goes back to them often.
- Buttons stand beside a field or a choice, such as a search field, a choice of view and "Download" above a list.
- The place for the buttons gets narrow. What has no room moves into a menu at the end, and comes back when there is room.

## When not to use

- There are 2 to 5 buttons that belong together and always fit: use `button-group`.
- The actions are for one row or one card and the place is small: use `dropdown-menu`.
- The bar has the commands of a whole application under words such as File and Edit: use `menubar`.
- The controls only filter a list: use `filter-bar`.
- The items go to other pages: use `primary-navigation` or `tabs`.
- The buttons end a form: place them in a cluster, with the primary action first.

## Content rules

1. Name in `label` what the controls work on: "Report", "Orders", "Picture".
2. Put the controls that are used most first. The last buttons move into the menu first.
3. Put controls that belong together side by side, and an `<hr>` between two groups. Two or three groups are enough.
4. Give each button that shows only an icon a `label`. It is its name, its tooltip, and its text in the menu.
5. Use at most one field that a person types in. The arrow keys leave it only at the end of its text.
6. Put fields only in a bar that goes across. In a bar that goes down, use buttons.
7. Use one size for all controls in the bar.

## Accessibility

- 1.3.1 Info and relationships: the bar has `role="toolbar"`, a name, and its direction.
- 1.4.10 Reflow: at any width every control is in the bar or in its menu. Fields that do not fit beside each other take a second row.
- 2.1.1 Keyboard: the bar is 1 Tab stop. The arrow keys along the bar, Home and End move between the controls, and skip one that is disabled.
- 2.1.2 No keyboard trap: in a text field the arrow keys move the cursor first, and leave the field at the end of the text.
- 2.4.3 Focus order: when the button with the focus moves into the menu, the focus goes to the button of the menu.
- 4.1.2 Name, role, value: a toggle button and a choice keep their state as items of the menu.
- ARIA pattern: Toolbar (WAI-ARIA Authoring Practices), with the Menu Button pattern for the menu.

## Related items

- `button-group`: related buttons as one unit, on its own or in a toolbar.
- `dropdown-menu`: a button that opens a list of actions.
- `menubar`: menus side by side, for the commands of an application.
- `filter-bar`: controls that filter a list, with the filters that are on.
