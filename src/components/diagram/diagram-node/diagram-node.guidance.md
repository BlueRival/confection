## When to use

- Show one thing in a diagram: a system, a step, a decision, a person, a document or a store of data.
- A `diagram-canvas` draws its nodes from data, with the settings below as the fields of each node. Use the tag itself in a drawing that you lay out yourself.

## When not to use

- The item needs a paragraph, a list or a button: use `card`. A connector joins cards too.
- A zone around several things: use `diagram-group`.

## Content rules

1. The shape says the kind. Use the same shape for the same kind in the whole drawing.

| Kind                                | Setting                                              |
| ----------------------------------- | ---------------------------------------------------- |
| A system, a service or a step       | `shape="box"`                                        |
| The start or the end of a flow      | `shape="pill"`, with `emphasis="strong"` for the end |
| A decision                          | `shape="diamond"`                                    |
| A database or other stored data     | `shape="cylinder"`                                   |
| A queue or a channel of messages    | `shape="tube"`                                       |
| A document or a file                | `shape="document"`                                   |
| A person                            | `shape="box"` with `icon="person"`                   |
| Several of the same, such as a team | `shape="stack"`                                      |
| A remark about another node         | `shape="note"`, with a dotted connector              |
| A system that somebody else runs    | `emphasis="quiet"` with `icon="external"`            |

2. The label of a system is a name: "Booking service". The label of a step starts with a verb: "Pack the order". The label of a decision is a question: "In stock?".
3. The detail names the product, the owner or the kind, in 1 to 3 words.
4. The status is one word: "Healthy", "Slow". The badge is 1 or 2 words: "New", "Phase 2".
5. Give each color one meaning, such as one team, and say it in a `legend`.
6. A note states one point in 1 or 2 sentences, in its `detail`. Join it to its node with `line="dotted"` and `arrows="none"`. Show at most 5 notes.
7. `src` is the address of a logo. A screen reader does not hear it, because the label has the name.

## Accessibility

- 1.4.1 Use of color: the shape, the icon and the text carry the meaning. Color never carries it alone.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on every fill in both modes.
- 1.4.11 Non-text contrast: the border meets 3:1 against `color.background.canvas` in both modes.
- 1.3.2 Meaningful sequence: a screen reader reads the nodes in their order in the page, so write them in the order of the flow.
- ARIA pattern: none. The node is text.

## Related items

- `connector`: joins two nodes.
- `diagram-canvas`: draws and places the nodes from data.
- `legend`: explains the shapes and the colors of a drawing.
