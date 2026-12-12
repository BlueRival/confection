## When to use

- Every diagram: a diagram with one node kind and one connector kind still has a legend.

## When not to use

- The colors of a chart: use `legend`.
- The steps of a flow: use a numbered list.

## Content rules

1. List every node kind, connector kind, boundary, marker, and meaningful color that the diagram uses, and nothing else.
2. A label states the meaning in 1 to 5 words: "Data flow", "Event or trigger".
3. The symbols are drawn with the classes of the diagram items, so they cannot differ from the diagram.
4. Order the groups: nodes, connectors, boundaries, markers.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.default`; the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- 1.3.1 Info and relationships: each group is a list with an `aria-label`. The symbol has `aria-hidden="true"` and the label states the meaning in text.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `legend`: the key of a chart.
- `drawing-title-block`: placed next to the legend on a sheet.
