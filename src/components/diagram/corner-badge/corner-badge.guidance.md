## When to use

- Mark a node that is new in this version or that belongs to a phase.

## When not to use

- A status: use the status part of `service-node`.
- A step number: use `connector` with `step`.

## Content rules

1. The text is 1 or 2 words: "New", "Phase 1".
2. The text always states the meaning. The color repeats it.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.default`; the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `service-node`, `retired-marker`, `connector`.
