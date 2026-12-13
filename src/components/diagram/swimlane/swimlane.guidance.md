## When to use

- Show which team performs each step of a process, such as a project request that passes from an account to the service team and the security office.
- Show handoffs between owners.

## When not to use

- A process owned by one team: use `process-node` without lanes.
- Zones of trust: use `boundary`.

## Content rules

1. The title names the owner: "Example Company support team".
2. Lanes run in the order that the work first passes between them, from the requester down.
3. A lane header is horizontal text.

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.default`; the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `process-node`, `decision-node`, `start-and-end-node`: the steps placed in a lane.
- `swimlane-canvas`: the layout that uses lanes.
