## When to use

- Explain the layers of the greenfield platform: account workloads, account bootstrap, shared networking, organization policy, and cloud identity.
- Show which team owns each layer.

## When not to use

- A flow between components: use the example "Architecture slide".
- Three equal items with no order: use `three-column-slide`.
- A hierarchy of people: use `diagram-canvas` with `direction="down"`.

## Content rules

1. The title states the structure: "5 layers separate account work from platform controls".
2. Example layers, top to bottom: "Account workloads" (Applications and data; Account or vendor); "Account bootstrap" (Project, service account, and SSO mapping; Example Company support team); "Shared networking" (VPN to on-premises and shared VPC hub; Example Company support team); "Organization policy" (Folders and security rules; Example Company support team); "Cloud identity" (Directory, SSO, and billing; Example Company support team).
3. The owner column names a team. It does not name a person.
4. Layer names are nouns in sentence case with no final period.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, bars from top to bottom (name, description, owner), footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: the stack is an ordered list. The speaker notes state that the order is top (specific) to bottom (foundation).
- 1.4.1 Use of color: the focus bar carries the words "In focus" and a heavier border.
- ARIA pattern: none.

## Related items

- `three-column-slide`: parallel items.
- The example "Architecture slide": flows.
- `phased-plan-sequence`: layers added across phases.
