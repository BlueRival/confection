## When to use

- Name the services a workload uses.
- Name the account or program that owns a record.
- Add a date, a stage, or a compliance scope to a card or a list row.

## When not to use

- A count or a state: use `badge`.
- The health of a system: use `status-pill`.
- A filter or an input that a reader can remove or select: use a chip component. A tag is read-only and has no remove button.

## Content rules

1. A label is the official name in its own capitalization: "BigQuery", "Cloud Run", "Harbor Supply Company".
2. A label is 1 to 4 words with no final period.
3. List tags in descending order of importance. Put the account first and the services after it.
4. Use the same icon for the same kind of tag everywhere.

## Accessibility

- 1.4.3 Contrast (minimum): the text meets 4.5:1 on its background in both modes.
- 1.4.11 Non-text contrast: the outline is decoration. The label carries the meaning.
- 1.3.1 Info and relationships: a group of tags is a list when the count matters. Put the tags in a `ul` with `role="list"` in that case.
- ARIA pattern: none. The tag is not focusable.

## Related items

- `badge`: a count or a short state.
- `status-pill`: system health.
- `cluster`: the layout for a group of tags.
