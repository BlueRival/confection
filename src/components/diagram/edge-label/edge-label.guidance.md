## When to use

- Give the protocol of a connection, such as "IPSec VPN".
- Label the answer on a branch, such as "Yes".

## When not to use

- A node name: the node has its own label.
- A long explanation: use `annotation-note`.

## Content rules

1. Place the label beside the line, or interrupt a long line with the plate.
2. Use 1 to 3 words: the protocol, the data, or the answer.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.default`; the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `data-flow-connector`, `decision-node`.
