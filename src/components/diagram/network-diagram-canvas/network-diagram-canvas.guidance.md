## When to use

- Show how the company on-premises network connects to the networking project and to account VPCs in the service platform.
- Record address ranges, link types, and link capacity for a network review.

## When not to use

- Application components and data flows: use `architecture-sheet`.
- The order of messages: use `sequence-diagram-canvas`.

## Content rules

1. Example title: "Connectivity between the company network and the greenfield organization".
2. Example boundaries: "company data center, New York" (brand border, contains "Core router, 10.10.0.0/16"); "company service platform" (contains "Networking project" with "HA VPN gateway" and "Shared VPC hub, 10.20.0.0/20", and "NGC production project" with "Account subnet, 10.20.16.0/24").
3. Example link label: "HA VPN, 2 tunnels, 3 Gbps each".
4. Site labels read "<name>, <city>". A Google Cloud region is named with its code in the detail line, such as "us-central1".
5. Ranges in examples come from the private ranges in RFC 1918.

## Accessibility

- 1.1.1 Non-text content: the diagram has a text description that states what it shows, in the order of the steps. In an `svg` it is the `title` and the `desc`.
- 1.4.1 Use of color: connector kinds differ by dash and label, and node kinds differ by shape and label. A status on a node has an icon and a word.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its fill.
- 1.4.11 Non-text contrast: lines and shape borders are 3:1 or more against the sheet.
- 1.3.2 Meaningful sequence: the reading order of the text description is sites from left to right, then each link from left to right.
- 1.1.1 Non-text content: the text description lists each link with its two ends, type, count, and capacity.
- ARIA pattern: none. An `svg` diagram has `role="img"` with a title and description when it has no interactive parts.

## Related items

- `boundary`, `bidirectional-connector`, `external-system-node`: the parts.
- `architecture-sheet`: application view of the same environment.
