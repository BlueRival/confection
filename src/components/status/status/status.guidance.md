## When to use

- `form="text"`: the live state of one service in a header or a card, such as "Cloud storage: Operational".
- `form="dot"`: the state of each item in a dense list, or a state inside running text.
- `form="pill"`: a state that a reader scans down a column of a table, or the state of a record beside its title.

## When not to use

- A count, or a word with no state behind it such as "New": use `badge`.
- A category: use `tag`.
- How bad a finding is: use `severity-swatch`.
- A message that explains a problem: use `inline-message`, `callout` or `alert-banner`.
- Work that runs and has no known state: use `spinner`.

## Content rules

1. Use `state` for the health of a system. It writes Operational, Degraded, Outage, Maintenance or Unknown in the language of the page.
2. Write any other state in `label`, in 1 to 3 words in sentence case: "Waiting for approval", "Approved". Use the same word and the same `tone` for the same state in every product.
3. Use "Unknown" only when a check gave no result.
4. Put the cause or the time in `detail` and not in the word. Give a time with its time zone: "Checked 10:42 AM UTC".

## Accessibility

- 1.4.1 Use of color: the word names the state. As text and as a pill, each tone also has its own shape.
- 1.4.3 Contrast (minimum): the words meet 4.5:1 in both modes. 1.4.11 Non-text contrast: the mark meets 3:1.
- 1.3.1 Info and relationships: the mark is decoration and is hidden from a screen reader.
- 4.1.3 Status messages: a new word is announced once through a `role="status"` region, with the name before it. The first word is silent.
- 2.2.2 Pause, stop, hide: after a change, a ring around the icon or the dot grows once and ends. It is off under reduced motion.

## Related items

- `badge`: a count, or a short word with no state.
- `tag`: a category.
- `severity-swatch`: how bad something is.
- `incident-communication`: what happened in an incident, step by step.
