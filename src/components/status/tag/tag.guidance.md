## When to use

- Name the services a workload uses.
- Name the account or program that owns a record.
- Add a date, a stage, or a compliance scope to a card or a list row.
- Say that a service is not finished yet, such as an alpha, a beta or a pilot: use `solid`, beside a sentence that says what it means for the reader.
- Show a choice that a reader can take away, such as a topic added to a record: use `removable`.
- Lead from a tag to everything with the same tag: use `href`, or `clickable` when the page stays.

## When not to use

- A finished service needs no tag for its stage.
- A count or a state: use `badge`.
- The health of a system: use `status`.
- The filters of a list: use `filter-bar`.
- A field that takes several values: use `multiselect`.
- A choice that stays on or off: use `button-group` with `selection`, or a checkbox.

## Content rules

1. A label is the official name in its own capitalization: "BigQuery", "Cloud Run", "Harbor Supply Company".
2. A label is 1 to 4 words with no final period.
3. List tags in descending order of importance. Put the account first and the services after it.
4. A stage stands before a sentence about it: "This is a new service. Your feedback will help us improve it."
5. Use the same icon for the same kind of tag everywhere.

## Accessibility

- 1.4.3 Contrast (minimum): the text meets 4.5:1 on its background in both modes.
- 1.4.11 Non-text contrast: the outline is decoration. The label carries the meaning.
- 1.3.1 Info and relationships: a group of tags is a list when the count matters. Put the tags in a `ul` with `role="list"` in that case.
- 2.1.1 Keyboard: the label of a tag with `clickable` or `href` and the remove button are each a stop of the Tab key.
- 2.4.3 Focus order: when the page removes a tag, it moves the focus to the next tag, or to the field when none is left.
- 2.5.8 Target size (minimum): the label and the remove button are at least 24 by 24 px.
- 4.1.2 Name, role, value: the name of the remove button is "Remove" and the label.
- ARIA pattern: none. A tag that has no action is not focusable.

## Related items

- `badge`: a count or a short state.
- `status`: system health.
- `cluster`: the layout for a group of tags.
