## When to use

- Show a database, a data warehouse, or a bucket, such as Cloud SQL, BigQuery, or Cloud Storage.

## When not to use

- A system that runs code: use `service-node`.
- A file: use `document-node`.
- A message channel: use `queue-node`.

## Content rules

1. The label names the data: "Bookings database". The detail names the product.
2. Draw the text in the body below the top curve.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.strong`, which meets 3:1 against the canvas in both modes.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `service-node`, `queue-node`, `document-node`.
