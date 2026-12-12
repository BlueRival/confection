## When to use

- Show where the company's environment ends and another party's begins.
- Show the company service platform, the company on-premises network, or a vendor network as zones.

## When not to use

- A group of nodes inside one project or folder: use `nested-container`.
- Steps grouped by owner: use `swimlane`.

## Content rules

1. The label states the zone and its owner: "company service platform (Example Company support team)".
2. A zone with no owner says so: "Internet (no owner)".
3. The frame has no fill, so the diagram background shows through.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.default`; the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `nested-container`: a container inside a boundary.
- `swimlane`: a band by owner.
