## When to use

- Document the architecture of a workload or of the landing zone for an architecture review, such as the network path from an account network to a workload in the greenfield organization.
- Attach the detailed diagram behind a simplified `architecture-diagram-slide`.

## When not to use

- A diagram with 9 or fewer nodes in a deck: use `architecture-diagram-slide`.
- Steps and decisions: use `process-flow-canvas`.
- Messages between parties over time: use `sequence-diagram-canvas`.
- Networks and sites: use `network-diagram-canvas`.

## Content rules

1. The diagram title states the subject: "Network path from account networks to workloads in the landing zone".
2. Example nodes: "Account users" (actor); "company on-premises network" (external system); "HA VPN gateway" (service); "Shared VPC" in the networking project; "Cloud Run service" and "Cloud SQL database" in the Northgate Clinic production project.
3. Example boundaries: "company service platform" (company-owned, brand border) containing "Networking project" and "Account folder: NGC" with "NGC production project".
4. Example flow list entries: 1 "Account users connect from the company network."; 2 "An HA VPN tunnel carries the traffic to the networking project."; 3 "The shared VPC routes the request to the NGC production project."
5. A label states what the node is or does. Spell out an abbreviation at its first use: "High availability VPN (HA VPN)".
6. The title block status field uses a value from Variants. The date reads 2026-11-12.

## Accessibility

- 1.1.1 Non-text content: the diagram has a text description that states what it shows, in the order of the steps. In an `svg` it is the `title` and the `desc`.
- 1.4.1 Use of color: connector kinds differ by dash and label, and node kinds differ by shape and label. A status on a node has an icon and a word.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its fill.
- 1.4.11 Non-text contrast: lines and shape borders are 3:1 or more against the sheet.
- 1.3.2 Meaningful sequence: the reading order of the text description is the flow list from step 1 to the last step, then the notes.
- ARIA pattern: none. An `svg` diagram has `role="img"` with a title and description when it has no interactive parts.

## Related items

- `architecture-diagram-slide`: the simplified version for a deck.
- `drawing-title-block`, `diagram-legend`, `boundary`: the parts.
