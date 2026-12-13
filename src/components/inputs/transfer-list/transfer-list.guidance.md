## When to use

- The user chooses many items from a list and must see what is chosen and what is left at the same time, such as the columns of a table or the members of a group.
- The chosen items have an order, which is the order in which the user adds them.

## When not to use

- There are 10 options or fewer. Use `checkbox-group`: it shows every option once and needs one action for each.
- There are more than about 50 items, or the user knows the name of what they want. Use `multiselect`, which finds an item as the user types.
- The user chooses one item. Use `radio-group` or `select`.
- The items only need a new order. This item does not reorder a list.

## Content rules

1. Say in the label what the user builds: "Columns to show", "People in the group".
2. Keep "Available" and "Chosen" as headings, or use words that name the result, such as "Shown".
3. Put the items to choose from in an order the user can scan: by the alphabet, unless another order is known to the user.
4. Keep each item to one short line. Two items never have the same text.
5. Say in the hint when the order of the chosen items matters.
6. Say near the list why an item cannot be moved.

## Accessibility

- 1.3.1 Info and relationships: the fieldset is named by the label, and each list is a group that is named by its heading.
- 2.1.1 Keyboard and 2.5.7 Dragging movements: every move is a checkbox and a button. Nothing is dragged.
- 2.4.3 Focus order: focus stays on the button after a move. A button with nothing to move keeps its place and is announced as unavailable.
- 4.1.3 Status messages: a polite message says how many items moved, where to, and how many are there now.
- ARIA pattern: groups of native checkboxes, and two buttons.

## Related items

- `checkbox-group`: a short list where any number can be chosen.
- `multiselect`: many options, found as the user types.
- `data-table`: rows that the user selects and acts on.
