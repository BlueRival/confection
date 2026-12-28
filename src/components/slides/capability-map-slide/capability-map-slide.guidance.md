## When to use

- Show which parts of the platform are in production, being built, or planned, such as identity, network, security, and cost.
- Show a program's coverage at one glance.

## When not to use

- Capabilities with dates: use `timeline-slide`.
- More than 16 capabilities: show the domains and place the full map after the talk, as in the example "Appendix slide".
- Scores or numbers per capability: use the example "Table slide".

## Content rules

1. The title states the finding: "9 of 16 platform capabilities are in production".
2. Example domains: "Identity and access", "Network", "Security and compliance", "Cost and operations".
3. Example capabilities: "Workforce SSO" (In production); "Shared VPC" (In production); "Private Service Connect" (Building); "Binary Authorization" (Planned); "Budget enforcement" (In production).
4. The title counts statuses from the cells. The count in the title matches the map.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, domains left to right (header, then capabilities top to bottom), legend, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: each domain is a heading with its capabilities as a list under it.
- 1.4.1 Use of color: status is a shape, a word, and a border style. Color adds nothing the others do not carry.
- ARIA pattern: none.

## Related items

- `timeline-slide`: the schedule behind the statuses.
- The example "Table slide": scores.
