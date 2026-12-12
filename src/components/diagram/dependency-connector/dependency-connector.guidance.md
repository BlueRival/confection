## When to use

- Show that one node needs another, such as a project that peers its network into the shared VPC.
- Cross a boundary: the connector keeps its line style when it crosses one.

## When not to use

- A connector with a different meaning: use the connector whose line style matches.

## Content rules

1. A connector has a label when its meaning is not clear from its kind and its end nodes. Use `edge-label`.
2. Connectors run horizontally or vertically with square bends, and cross as seldom as possible.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.default`; the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `edge-label`: text on a connector.
- `step-badge`: a numbered marker on a connector.
- `diagram-legend`: lists the connector kinds.
