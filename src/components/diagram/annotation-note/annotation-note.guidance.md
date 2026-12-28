## When to use

- State an assumption, a constraint, or an open question about a part of the diagram.

## When not to use

- The meaning of a symbol: use `diagram-legend`.
- A step in the flow: use the numbered list.

## Content rules

1. One note states one point, in 1 or 2 sentences.
2. Show up to 5 notes on a sheet.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.default`; the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `diagram-canvas`: the drawing that a note is about.
