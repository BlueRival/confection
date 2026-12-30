## When to use

- A category of an item, such as its team, its service or its due date.
- The state of a record, such as "Approved" or "In review", beside its title or down a column of a table: use `tone` with `mark="tone"`.
- A count beside a heading, a tab or a name, such as 47 open findings: use `count`.
- How a figure changed, such as 12.4% more than last month: use `mark` with `increase`, `decrease` or `unchanged`.
- The stage of a service that is not finished, such as an alpha, a beta or a pilot: use `solid`, beside a sentence that says what it means for the reader.
- A choice that a reader can take away, such as a topic added to a record: use `removable`.
- A way to everything with the same tag: use `href`, or `clickable` when the page stays.

## When not to use

- The live health of a service, which a screen reader must hear when it changes: use `status`.
- A figure that is the main thing on a card: use `stat-block`, which also shows its change.
- A message that needs a sentence: use `callout`.
- The filters of a list: use `filter-bar`.
- A field that takes several values: use `multiselect`.
- A choice that stays on or off: use `button-group` with `selection`, or a checkbox.

## Content rules

1. A label is 1 to 4 words in sentence case with no final period. A name keeps its own capital letters: "Harbor Supply Company".
2. Use the same word, tone and icon for the same thing everywhere.
3. Give a count as a number in `count`: the tag writes the number marks of the page and cuts a count above `max`. Say what is counted in `counts`, in the plural: "open findings". Leave the tag out when the count is 0, unless 0 is the answer that the reader needs.
4. For a change, the label is the amount with its unit: "12.4%" or "38 orders". Leave out "up" and "down". Set the tone from what the change means to the reader: fewer failures is a success. Name the period beside it.
5. Use `solid` for one tag in a view at most, the one that matters most.
6. A stage stands before a sentence about it: "This is a new service. Your feedback will help us improve it."

## Accessibility

- 1.4.1 Use of color: the tag always holds text. With `mark="tone"` each tone has a shape of its own, and each direction of a change has one too.
- 1.4.3 Contrast (minimum): the text meets 4.5:1 on its background in both modes. 1.4.11 Non-text contrast: the mark meets 3:1.
- 1.3.1 Info and relationships: a screen reader hears "Increase" or "Decrease" before the amount, and the whole count with what it counts, also when the tag shows "99+". Put a group of tags in a `ul` with `role="list"` when it matters how many there are.
- 2.1.1 Keyboard: the label of a tag with `clickable` or `href` and the remove button are each a stop of the Tab key.
- 2.4.3 Focus order: when the page removes a tag, it moves the focus to the next tag, or to the field when none is left.
- 2.5.8 Target size (minimum): the label and the remove button are at least 24 by 24 px.
- 4.1.2 Name, role, value: the name of the remove button is "Remove" and the label.
- ARIA pattern: none. A tag that has no action is not focusable, and a change of its word is not announced.

## Related items

- `status`: the live health of a service.
- `stat-block`: a count or a change as the main figure.
- `marker`: a number or a letter that points at a place.
- `table`: a cell draws a tag from `{ text, tone }`, and from `{ amount, direction, sentiment }`.
- `cluster`: the layout for a group of tags.
