## When to use

- Show the confidence of a cost forecast or a capacity estimate.
- Show the confidence of a result that comes from a model or a sample.

## When not to use

- A health state: use `status`.
- A severity level: use `status` with a tone.
- A progress value: use `progress-bar`.

## Content rules

1. The label is the level followed by the word "confidence".
2. The detail names the basis of the estimate.
3. Use only High, Medium, and Low.

## Accessibility

- 1.4.1 Use of color: the label states the level in words and the segments give the same level by count.
- 1.4.11 Non-text contrast: the segment outline meets 3:1 on the surface.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` and `color.background.canvas` in both modes.
- In forced colors mode the segments keep their colors.
- ARIA pattern: none. The segments are decoration.

## Related items

- `progress-bar`: a value against a limit, with `measure`.
- `status`: the state of a service or a request.
- `status`: a state or a severity level in a word.
