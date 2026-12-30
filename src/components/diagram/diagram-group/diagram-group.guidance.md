## When to use

- Frame the nodes of a diagram that belong together: a place, a network, a project, a team.
- Show one lane of a process, in a `diagram-canvas` with `lanes`.

## When not to use

- Content of a page that belongs together: use `card` or `section`.
- One system with a name and a detail: use `diagram-node`.

## Content rules

1. The label names the kind and the thing where both help: "Project: patient portal". A lane has the name of a team or a role, never of a person.
2. The detail names the owner or the place.
3. A dashed border is for a zone, such as a network or a company. A solid border is for a thing with content, such as a project.
4. Groups lie in each other at most 3 levels deep.
5. Give each color one meaning in the whole diagram.

## Accessibility

- 1.3.1 Info and relationships: the frame is a group with the name of its label, so a screen reader says where the nodes belong.
- 1.4.1 Use of color: the label and the border carry the meaning. Color never carries it alone.
- 1.4.3 Contrast (minimum): the label and the detail meet 4.5:1 on every fill in both modes.
- 1.4.11 Non-text contrast: the border meets 3:1 against `color.background.canvas` in both modes.
- ARIA pattern: none.

## Related items

- `diagram-canvas`: draws and places the groups and the nodes from data. A node with `nodes` of its own is a group.
- `diagram-node`: one thing in a group.
