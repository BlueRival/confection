## When to use

- Number the steps of a flow through an architecture.

## When not to use

- More than 12 steps: split the diagram.
- The order of nodes in a process: the connectors show it.

## Content rules

1. Number from 1 in reading order.
2. Every badge has an entry in the numbered list below or beside the diagram.
3. Place the badge on the connector next to the start of the step.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.default`; the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `data-flow-connector`.
