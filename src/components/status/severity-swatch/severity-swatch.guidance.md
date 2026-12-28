## When to use

- Show the severity of a security finding, a risk, or an incident in a table or a list.
- Show the level of a vulnerability next to its name.

## When not to use

- A health state: use `status`.
- A count: use `badge`.
- A swatch for a chart series: use `legend`.

## Content rules

1. The word is one of Critical, High, Medium, or Low, in sentence case.
2. Use the four words in every product and the same order.
3. Do not add other levels. Informational findings use Low.

## Accessibility

- 1.4.1 Use of color: each level has its own shape and its own word.
- 1.4.11 Non-text contrast: the shape meets 3:1 on its background in both modes.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` and `color.background.canvas` in both modes.
- In forced colors mode the shape keeps its color.
- ARIA pattern: none. The shape is decoration.

## Related items

- `status`: the state of a service or a request.
- `badge`: a number beside a heading.
