## When to use

- Show the health of a service, a workload, a pipeline, or a scan in a table or a card.
- Show a state that a reader scans down a list, such as Healthy, Degraded, or Outage.

## When not to use

- A count or a state with no health meaning, such as "New": use `badge`.
- A category: use `tag`.
- A compact status in a dense list or table cell: use `status-dot`, a dot with a short word.
- A message about an event: use a callout.

## Content rules

1. The word is 1 word in sentence case: Healthy, Degraded, Outage, Maintenance, Unknown.
2. Use the same word for the same state in every product.
3. Success and neutral share the dot shape and differ by word and tone. Do not use a neutral pill where a success or error state is known.
4. State the cause or the time in the text beside the pill and not in the pill.

## Accessibility

- 1.4.1 Use of color: each state has a word and its own shape. The shape also differs between warning (triangle), error (diamond), and info (ring).
- 1.4.3 Contrast (minimum): the text meets 4.5:1 on its background in both modes. 1.4.11 Non-text contrast: the shape meets 3:1 on its background.
- 1.3.1 Info and relationships: the shape is decoration with no text alternative, because the word carries the meaning.
- In forced colors mode the shape keeps its color.
- ARIA pattern: none. Do not use `role="status"`, because the pill does not announce changes.

## Related items

- `badge`: a count or a short state with no leading shape.
- `status-dot`: a dot with a short word, for dense lists. Severity levels use `severity-swatch`, with the same shapes.
- `table`: the usual place for a column of pills.
