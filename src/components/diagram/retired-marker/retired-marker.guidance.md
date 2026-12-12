## When to use

- Show a system that is shut down but still named in the drawing.
- Show what a design replaces.

## When not to use

- A path that does not work: use `unavailable-connector`.
- A node planned for the future: use `corner-badge`.

## Content rules

1. The tag text is "Retired" and, when known, the month: "Retired June 2026".
2. The hatch is light, so the node label stays readable.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.strong`, which meets 3:1 against the canvas in both modes.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `unavailable-connector`, `service-node`, `corner-badge`.
