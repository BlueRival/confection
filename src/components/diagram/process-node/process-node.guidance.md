## When to use

- Show a step that a person or a system performs, such as "Review request".

## When not to use

- A question with branches: use `decision-node`.
- The start or end of the flow: use `start-and-end-node`.
- A running system: use `service-node`.

## Content rules

1. The label starts with a verb: "Review request", "Create project".
2. Use 2 to 5 words.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.strong`, which meets 3:1 against the canvas in both modes.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `decision-node`, `start-and-end-node`, `swimlane`.
