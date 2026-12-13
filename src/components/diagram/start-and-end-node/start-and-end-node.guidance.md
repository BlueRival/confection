## When to use

- Mark the first step of a flow and each of its outcomes.

## When not to use

- A step: use `process-node`.

## Content rules

1. A start names the trigger: "Project needed". An end names the outcome: "Project ready".
2. The border weight shows start or end. The label states it too.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.strong`, which meets 3:1 against the canvas in both modes.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `process-node`, `decision-node`, `swimlane`.
