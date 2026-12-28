## When to use

- Show a Pub/Sub topic or another channel that holds messages between services.

## When not to use

- A database: use `data-store-node`.

## Content rules

1. The label names the messages: "Booking events".

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.strong`, which meets 3:1 against the canvas in both modes.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `connector` with a dashed line: the arrow that publishes to a queue.
- `data-store-node`.
