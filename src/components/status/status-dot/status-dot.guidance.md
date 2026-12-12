## When to use

- Show the state of an item beside its name in a list, such as "Healthy" beside a workload.
- Show a state inside running text or a key-value list where `status-pill` is too heavy.

## When not to use

- A state a reader scans down a table column: use `status-pill`, which also has a shape per state.
- A count or a short label: use `badge`.
- A state without a word. The word is required.
- Severity: use `severity-swatch`.

## Content rules

1. The label is 1 word in sentence case and uses the same word for the same state in every product.
2. The label is always present. Never place the dot alone.
3. State the cause or the time in `detail`, not in the label.

## Accessibility

- 1.4.1 Use of color: the label names the state in text. The dot color is an extra cue.
- 1.4.11 Non-text contrast: the dot meets 3:1 on its background.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` and `color.background.canvas` in both modes.
- 1.3.1 Info and relationships: the dot is decoration with no text alternative.
- ARIA pattern: none. Do not use `role="status"`.

## Related items

- `status-pill`: a bordered pill with a shape per state.
- `severity-swatch`: shape and word for severity.
- `badge`: a count or short label.
