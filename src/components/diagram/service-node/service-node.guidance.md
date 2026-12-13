## When to use

- Show a system that runs, such as a Cloud Run service, a VPN gateway, or a pipeline.
- Show a system with an optional status, such as "Healthy" or "Over budget".

## When not to use

- A person or a group of people: use `actor-node`.
- A place that holds data: use `data-store-node`.
- A system outside the diagram owner's control: use `external-system-node`.
- A step in a flow: use `process-node`.

## Content rules

1. The label names what the service is, in sentence case, with no final period. Good: "Booking service". Bad: "The booking service app".
2. The detail names the product or owner: "Cloud Run" or "NGC".
3. A status is one word: "Healthy", "Degraded", "Over budget".
4. Spell out an abbreviation at its first use in the drawing or its description.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.strong`, which meets 3:1 against the canvas in both modes.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `actor-node`, `data-store-node`, `external-system-node`: the other node kinds.
- `boundary` and `nested-container`: the regions that hold nodes.
- `icon`: the status icon.
