## When to use

- Show that something goes from one element to another: data, a request, an order, money.
- Show that one element needs or starts another, or that two are linked.
- Join any elements of a page: the nodes of a diagram, cards, or groups.

## When not to use

- The elements are steps in one row: use `stepper` or `process-list`.
- The amounts that flow matter: use `sankey-diagram`.
- The order of messages between systems over time matters: use `sequence-diagram`.

## Content rules

1. Give each kind of line one meaning in a drawing, and say it in a `legend`: solid for data, dashed for an event, dotted for a dependency.
2. The label says what goes along the line, in 1 to 4 words: "Order accepted".
3. A step number matches an entry in a numbered list beside the drawing.
4. `state="closed"` is for a path that somebody closed on purpose, and `state="broken"` for one that failed. The label says why or since when.
5. Leave the sides to the connector. Set `from-side` or `to-side` only where the drawing has a direction of its own.

## Accessibility

- 1.1.1 Non-text content: each connector is one image with a name made of its step, the names of its ends, its label and its state: "Step 1, Shop to Orders, Order".
- 1.4.1 Use of color: the line, the arrowheads, the mark and the label carry the meaning. Color never carries it alone.
- 1.4.3 Contrast (minimum): the label meets 4.5:1 on the surfaces of the library in both modes.
- 1.4.11 Non-text contrast: every line color meets 3:1 against `color.background.canvas` in both modes.
- ARIA pattern: none.

## Related items

- `diagram-canvas`: draws the connectors and places their ends, from data.
- `legend`: explains the lines of a drawing.
- `card`: an end of a connector outside a diagram.
