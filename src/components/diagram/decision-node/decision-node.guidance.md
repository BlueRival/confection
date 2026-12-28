## When to use

- Show a yes or no check, such as "Request complete?".

## When not to use

- A step that does work: use `process-node`.
- More than 3 branches: split the decision.

## Content rules

1. The label is a question that ends with a question mark: "Approved?".
2. Every outgoing connector is labeled with an answer.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.strong`, which meets 3:1 against the canvas in both modes.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `connector`: its `label` gives the answer.
- `process-node`.
