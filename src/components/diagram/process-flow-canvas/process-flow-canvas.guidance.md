## When to use

- Document a procedure with decisions, such as how an account requests a new service project.
- Show an approval path before it is built in a pipeline.

## When not to use

- Steps owned by different teams: use `swimlane-canvas`.
- Parts of a system and their data flows: use `architecture-sheet`.
- Messages between systems over time: use `sequence-diagram-canvas`.

## Content rules

1. Example title: "Request a service project for an account workload".
2. Example flow: "Account submits a project request" (start); "Review the workload architecture"; decision "Is the workload on the approved list?" with exits "Yes" and "No"; "No" leads to "Request an exception review"; "Yes" leads to "Run the security review"; then "Approve the request"; "Create the project with the bootstrap pipeline"; "Notify the requester" (end).
3. Step labels are imperative: "Review the workload architecture".
4. Decision questions can be answered with the words on the exits.

## Accessibility

- 1.1.1 Non-text content: the diagram has a text description that states what it shows, in the order of the steps. In an `svg` it is the `title` and the `desc`.
- 1.4.1 Use of color: connector kinds differ by dash and label, and node kinds differ by shape and label. A status on a node has an icon and a word.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its fill.
- 1.4.11 Non-text contrast: lines and shape borders are 3:1 or more against the sheet.
- 1.3.2 Meaningful sequence: the reading order of the text description is the main path from the start node to the first end node, then each branch.
- ARIA pattern: none. An `svg` diagram has `role="img"` with a title and description when it has no interactive parts.

## Related items

- `swimlane-canvas`: the same flow split by owner.
- `process-node`, `decision-node`, `start-and-end-node`: the node shapes.
