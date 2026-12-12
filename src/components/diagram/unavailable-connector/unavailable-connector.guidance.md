## When to use

- Show a route that was closed on purpose, such as a peering that is removed. Use the default variant.
- Show a path that broke or is blocked, such as a firewall rule that stops a planned route. Use the blocked variant.

## When not to use

- A path that works: use `data-flow-connector`, `event-connector`, or `dependency-connector`.
- A retired node: use `retired-marker`.

## Content rules

1. The status text names the state: "Closed" for a route closed on purpose, "Blocked" for a route that broke or is blocked.
2. A route closed on purpose never uses the error color or the cross. A route that broke or is blocked always uses both.
3. The mark and the text carry the meaning. The error color repeats it for the blocked variant.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.default`; the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `retired-marker`: a retired node.
- `dependency-connector`: a path that works.
