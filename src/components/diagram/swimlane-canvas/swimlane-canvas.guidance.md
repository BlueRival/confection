## When to use

- Show who does what in a handoff-heavy process, such as a project request that passes from an account to the service team, the security office, and a pipeline.
- Find the handoffs that delay a process.

## When not to use

- A process owned by one team: use `process-flow-canvas`.
- Parts of a system: use `architecture-sheet`.
- Messages between systems: use `sequence-diagram-canvas`.

## Content rules

1. Example title: "Project request handoffs, from request to access".
2. Example lanes, top to bottom: "Account requester"; "Example Company support team"; "Information security office"; "Bootstrap pipeline".
3. Example steps: Account requester "Submit the project request"; Example Company support team "Review the architecture"; Information security office "Complete the security review"; Example Company support team "Approve the request"; Bootstrap pipeline "Create the project"; Account requester "Confirm access".
4. Lane headers are team names in sentence case. A person's name is never a lane.

## Accessibility

- 1.1.1 Non-text content: the diagram has a text description that states what it shows, in the order of the steps. In an `svg` it is the `title` and the `desc`.
- 1.4.1 Use of color: connector kinds differ by dash and label, and node kinds differ by shape and label. A status on a node has an icon and a word.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its fill.
- 1.4.11 Non-text contrast: lines and shape borders are 3:1 or more against the sheet.
- 1.3.2 Meaningful sequence: the reading order of the text description is lanes from top to bottom, and within each lane the steps from left to right, merged into time order.
- ARIA pattern: none. An `svg` diagram has `role="img"` with a title and description when it has no interactive parts.

## Related items

- `swimlane`: the lane element.
- `process-flow-canvas`: a flow with one owner.
- `timeline-slide`: dates for the same process.
