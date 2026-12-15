## When to use

- Show the structure of the Example Company support team and the roles it works with.
- Show who an account role reports to in a workload's governance.

## When not to use

- The flow of work between teams: use `swimlane-canvas`.
- Systems and their connections: use `architecture-sheet`.
- A list of contacts: use a table in a document.

## Content rules

1. Example title: "Example Company support team reporting structure".
2. Example roles: "Deputy CTO, Infrastructure" at the top; "support team lead" below it; "Platform engineers", "Security engineers", and "Cloud architects" at the third level; one "Open position" under "Platform engineers".
3. Roles are titles in sentence case. A name appears only in the Roles and names variant and comes from the HR system of record.
4. The title block date is the date the chart was checked against the HR system of record.

## Accessibility

- 1.1.1 Non-text content: the diagram has a text description that states what it shows, in the order of the steps. In an `svg` it is the `title` and the `desc`.
- 1.4.1 Use of color: connector kinds differ by dash and label, and node kinds differ by shape and label. A status on a node has an icon and a word.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its fill.
- 1.4.11 Non-text contrast: lines and shape borders are 3:1 or more against the sheet.
- 1.3.2 Meaningful sequence: the reading order of the text description is the root, then each level from left to right, parent before children.
- 1.3.1 Info and relationships: the text description is a nested list, with each role listed under the role it reports to.
- ARIA pattern: none. An `svg` diagram has `role="img"` with a title and description when it has no interactive parts.

## Related items

- `actor-node`: the role node.
- `swimlane-canvas`: work across teams.
- `diagram-legend`: the legend.
